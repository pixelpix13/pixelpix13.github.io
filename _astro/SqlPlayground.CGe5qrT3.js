const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/dist.BYpHnH5L.js","_astro/rolldown-runtime.DoHqwKmD.js","_astro/preload-helper.DujfdzVc.js"])))=>i.map(i=>d[i]);
import{a as e}from"./rolldown-runtime.DoHqwKmD.js";import{t}from"./react.FMRzMLJK.js";import{t as n}from"./jsx-runtime.CyIs7yeq.js";import{t as r}from"./preload-helper.DujfdzVc.js";var i=e(t(),1),a=`-- Small multi-tenant inventory dataset used by the SQL playground and the SQL tests.
-- PostgreSQL dialect. Runs in PGlite (in the browser) and in the docker-compose Postgres.
CREATE TABLE tenants (
  id    INT PRIMARY KEY,
  name  TEXT NOT NULL
);

CREATE TABLE products (
  id         INT PRIMARY KEY,
  tenant_id  INT NOT NULL REFERENCES tenants(id),
  sku        TEXT NOT NULL,
  name       TEXT NOT NULL,
  price      NUMERIC(10,2) NOT NULL CHECK (price >= 0),
  stock      INT NOT NULL DEFAULT 0,
  UNIQUE (tenant_id, sku)
);

CREATE TABLE orders (
  id          INT PRIMARY KEY,
  tenant_id   INT NOT NULL REFERENCES tenants(id),
  product_id  INT NOT NULL REFERENCES products(id),
  quantity    INT NOT NULL CHECK (quantity > 0),
  ordered_at  DATE NOT NULL
);

INSERT INTO tenants VALUES (1, 'Acme Hardware'), (2, 'Bright Books');

INSERT INTO products VALUES
  (1, 1, 'HAM-01', 'Claw hammer',     19.99, 40),
  (2, 1, 'SCR-10', 'Screwdriver set', 24.50, 15),
  (3, 1, 'TAP-05', 'Measuring tape',   9.75,  0),
  (4, 2, 'BK-101', 'Learning SQL',    39.00, 12),
  (5, 2, 'BK-202', 'Clean Code',      34.00,  7),
  (6, 2, 'BK-303', 'Designing APIs',  45.00,  3);

INSERT INTO orders VALUES
  (1, 1, 1, 2, '2026-11-01'),
  (2, 1, 2, 1, '2026-11-02'),
  (3, 1, 1, 5, '2026-11-05'),
  (4, 2, 4, 1, '2026-11-03'),
  (5, 2, 5, 2, '2026-11-04'),
  (6, 2, 4, 3, '2026-11-07'),
  (7, 2, 6, 1, '2026-11-08');
`,o=n();function s({initial:e=`SELECT t.name AS tenant, p.name, p.stock
FROM products p
JOIN tenants t ON t.id = p.tenant_id
ORDER BY t.name, p.name;`}){let t=i.useRef(null),[n,s]=i.useState(!1),[c,l]=i.useState(e),[u,d]=i.useState(null);async function f(){s(!1);let{PGlite:e}=await r(async()=>{let{PGlite:e}=await import(`./dist.BYpHnH5L.js`);return{PGlite:e}},__vite__mapDeps([0,1,2]));await t.current?.close();let n=new e;await n.exec(a),t.current=n,s(!0)}i.useEffect(()=>(f(),()=>{t.current?.close()}),[]);async function p(){if(!t.current)return;let e=performance.now();try{let n=await t.current.query(c,[],{rowMode:`array`});d({fields:n.fields.map(e=>e.name),rows:n.rows,ms:performance.now()-e})}catch(e){d({error:e.message})}}return o.jsxs(`div`,{className:`not-prose card`,"data-sql-playground":!0,children:[o.jsx(`label`,{htmlFor:`sql-input`,className:`font-semibold`,children:`SQL (PostgreSQL)`}),o.jsx(`textarea`,{id:`sql-input`,className:`mt-2 h-40 w-full font-mono text-sm`,value:c,spellCheck:!1,onChange:e=>l(e.target.value),onKeyDown:e=>{(e.ctrlKey||e.metaKey)&&e.key===`Enter`&&p()}}),o.jsxs(`div`,{className:`mt-2 flex flex-wrap items-center gap-2`,children:[o.jsx(`button`,{className:`btn btn-primary`,onClick:p,disabled:!n,"data-testid":`sql-run`,children:n?`Run (Ctrl+Enter)`:`Starting Postgres…`}),o.jsx(`button`,{className:`btn`,onClick:f,children:`Reset data`}),o.jsx(`span`,{className:`text-sm muted`,children:`Tables: tenants, products, orders`})]}),o.jsxs(`div`,{className:`mt-3 overflow-x-auto`,"aria-live":`polite`,"data-testid":`sql-result`,children:[u&&`error`in u&&o.jsx(`p`,{role:`alert`,className:`font-mono text-sm`,style:{color:`var(--bad)`},children:u.error}),u&&`rows`in u&&o.jsxs(o.Fragment,{children:[o.jsxs(`table`,{className:`w-full text-sm`,children:[o.jsx(`thead`,{children:o.jsx(`tr`,{children:u.fields.map(e=>o.jsx(`th`,{className:`border px-2 py-1 text-left`,style:{borderColor:`var(--border)`},scope:`col`,children:e},e))})}),o.jsx(`tbody`,{children:u.rows.map((e,t)=>o.jsx(`tr`,{children:e.map((e,t)=>o.jsx(`td`,{className:`border px-2 py-1 font-mono`,style:{borderColor:`var(--border)`},children:String(e)},t))},t))})]}),o.jsxs(`p`,{className:`mt-1 text-xs muted`,children:[u.rows.length,` row(s) in `,u.ms.toFixed(1),` ms`]})]})]})]})}export{s as default};