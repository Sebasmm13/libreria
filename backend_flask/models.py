from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash

db = SQLAlchemy()

class Usuario(db.Model):
    __tablename__ = 'usuarios'
    
    id = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    password_hash = db.Column(db.String(200), nullable=False)
    rol = db.Column(db.String(50), default='usuario')

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

class Producto(db.Model):
    __tablename__ = 'productos'
    
    id = db.Column(db.Integer, primary_key=True)
    codigo = db.Column(db.String(50), unique=True, nullable=False) # Equivale al ISBN
    titulo = db.Column(db.String(200), nullable=False)
    autor = db.Column(db.String(150))
    genero = db.Column(db.String(100), default='General')
    precio = db.Column(db.Float, default=0.0)
    stock = db.Column(db.Integer, default=0)
    descripcion = db.Column(db.Text)

    def to_dict(self):
        return {
            'id': self.id,
            'codigo': self.codigo,
            'titulo': self.titulo,
            'autor': self.autor,
            'genero': self.genero,
            'precio': self.precio,
            'stock': self.stock,
            'descripcion': self.descripcion
        }
