const {useState, useEffect, useRef} = React;

function uid(){ return Math.random().toString(36).slice(2,9); }

function load(){ try{ return JSON.parse(localStorage.getItem('todo-list:v1')||'[]'); }catch(e){return [];} }
function save(items){ localStorage.setItem('todo-list:v1', JSON.stringify(items)); }

function App(){
  const [items, setItems] = useState(load());
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('all');
  const inputRef = useRef();

  useEffect(()=> save(items), [items]);

  function add(){
    if(!text.trim()) return; const it = {id: uid(), text: text.trim(), done:false, created: Date.now()};
    setItems([it, ...items]); setText(''); inputRef.current.focus();
  }

  function toggle(id){ setItems(items.map(i=> i.id===id ? {...i, done: !i.done} : i)); }
  function remove(id){ setItems(items.filter(i=>i.id!==id)); }
  function clearDone(){ setItems(items.filter(i=>!i.done)); }
  function edit(id,newText){ setItems(items.map(i=> i.id===id ? {...i, text:newText} : i)); }
  function reorder(from,to){ const arr = items.slice(); const [m] = arr.splice(from,1); arr.splice(to,0,m); setItems(arr); }

  const visible = items.filter(i=> filter==='all' ? true : (filter==='active' ? !i.done : i.done));

  return (
    <div className="card">
      <div className="row">
        <input ref={inputRef} value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter') add(); }} placeholder="Ajouter une tâche..." className="input" />
        <button className="btn" onClick={add}>Ajouter</button>
      </div>

      <div className="controls">
        <div className="small">Filtrer :</div>
        <button className={"btn " + (filter==='all' ? '' : 'secondary')} onClick={()=>setFilter('all')}>Toutes</button>
        <button className={"btn " + (filter==='active' ? '' : 'secondary')} onClick={()=>setFilter('active')}>Actives</button>
        <button className={"btn " + (filter==='done' ? '' : 'secondary')} onClick={()=>setFilter('done')}>Terminées</button>

        <div style={{flex:1}} />
        <button className="btn secondary" onClick={clearDone}>Supprimer terminées</button>
      </div>

      <div className="list">
        {visible.length===0 ? (
          <div className="small">Aucune tâche pour ce filtre — ajoute-en une !</div>
        ) : visible.map((it, idx)=> (
          <div key={it.id} className={"item " + (it.done? 'done':'')}>
            <label className="checkbox"><input type="checkbox" checked={it.done} onChange={()=>toggle(it.id)} /></label>
            <div className="text" contentEditable suppressContentEditableWarning onBlur={e=>edit(it.id, e.target.textContent)}>{it.text}</div>
            <div className="actions">
              <button className="btn secondary" onClick={()=>remove(it.id)}>Suppr</button>
            </div>
          </div>
        ))}
      </div>

      <div className="small">{items.length} tâche(s) — {items.filter(i=>i.done).length} terminée(s)</div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
