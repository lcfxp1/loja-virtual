const express = require('express');
const Database = require('better-sqlite3');
const path = require('path');
const app = express();
const db = new Database(process.env.DB_PATH || 'loja.db');
const PORT = process.env.PORT || 10000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'troque-esta-senha';
const WHATSAPP = (process.env.WHATSAPP || '').replace(/\D/g, '');

db.exec(`CREATE TABLE IF NOT EXISTS products (
 id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, description TEXT DEFAULT '',
 price REAL NOT NULL, image TEXT DEFAULT '', category TEXT DEFAULT 'Geral',
 stock INTEGER DEFAULT 0, active INTEGER DEFAULT 1
)`);
if (db.prepare('SELECT COUNT(*) n FROM products').get().n === 0) {
 const add = db.prepare('INSERT INTO products(name,description,price,image,category,stock) VALUES(?,?,?,?,?,?)');
 [
  ['Fone Pulse Pro','Som envolvente e conforto para o dia todo.',129.90,'https://images.unsplash.com/photo-150auto=format&fit=crop&w=800&q=85','Áudio',25],
  ['Mochila Urban','Design minimalista e espaço inteligente.',159.90,'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85','Acessórios',18],
  ['Garrafa térmica Flow','Sua bebida na temperatura ideal por mais tempo.',69.90,'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85','Lifestyle',40],
  ['Óculos Solar Axis','Um toque contemporâneo para qualquer ocasião.',89.90,'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=85','Estilo',12]
 ].forEach(p => add.run(...p));
}
app.use(express.json());
app.use(express.static(path.join(__dirname,'public')));
app.get('/api/products', (req,res) => res.json(db.prepare('SELECT * FROM products WHERE active=1 ORDER BY id DESC').all()));
function admin(req,res,next){if(req.headers.authorization !== 'Bearer '+ADMIN_PASSWORD) return res.status(401).json({error:'Acesso negado'});next();}
app.post('/api/admin/login',(req,res)=>res.json({ok:req.body.password===ADMIN_PASSWORD}));
app.post('/api/admin/products',admin,(req,res)=>{
 const p=req.body;
 if(!p.name || !Number.isFinite(Number(p.price))) return res.status(400).json({error:'Nome e preço são obrigatórios.'});
 const result=db.prepare('INSERT INTO products(name,description,price,image,category,stock) VALUES(?,?,?,?,?,?)').run(p.name,p.description||'',Number(p.price),p.image||'',p.category||'Geral',Number(p.stock)||0);
 res.json({id:result.lastInsertRowid});
});
app.delete('/api/admin/products/:id',admin,(req,res)=>{db.prepare('DELETE FROM products WHERE id=?').run(req.params.id);res.json({ok:true});});
app.get('/api/config',(req,res)=>res.json({whatsapp:WHATSAPP}));
app.listen(PORT,'0.0.0.0',()=>console.log('Vértice Store rodando na porta '+PORT));
