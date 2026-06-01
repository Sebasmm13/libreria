import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import jwt
import datetime
from models import db, Usuario, Producto

load_dotenv()

app = Flask(__name__)
CORS(app)

# Database Configuration
db_url = os.environ.get('DATABASE_URL')
if db_url and db_url.startswith("postgres://"):
    db_url = db_url.replace("postgres://", "postgresql://", 1)

app.config['SQLALCHEMY_DATABASE_URI'] = db_url
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = os.environ.get('JWT_SECRET', 'dev_secret_key')

db.init_app(app)

# Endpoints

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({'message': 'Faltan credenciales'}), 400

    usuario = Usuario.query.filter_by(email=email).first()
    
    if not usuario or not usuario.check_password(password):
        return jsonify({'message': 'Credenciales inválidas'}), 401

    token = jwt.encode({
        'id': usuario.id,
        'email': usuario.email,
        'nombre': usuario.nombre,
        'rol': usuario.rol,
        'exp': datetime.datetime.utcnow() + datetime.timedelta(days=1)
    }, app.config['SECRET_KEY'], algorithm='HS256')

    return jsonify({
        'message': 'Login exitoso',
        'token': token,
        'usuario': {
            'id': usuario.id,
            'nombre': usuario.nombre,
            'email': usuario.email,
            'rol': usuario.rol
        }
    }), 200

@app.route('/api/productos/buscar', methods=['GET'])
def buscar_producto():
    q = request.args.get('q', '')
    if not q:
        return jsonify([]), 200
    
    # Buscar por código exacto o por título parcial
    productos = Producto.query.filter(
        (Producto.codigo == q) | (Producto.titulo.ilike(f'%{q}%'))
    ).all()
    
    if not productos:
        return jsonify({'message': 'Producto no encontrado'}), 404
    
    return jsonify([p.to_dict() for p in productos]), 200

@app.route('/api/productos', methods=['GET'])
def listar_productos():
    genero = request.args.get('genero')
    if genero and genero != 'Todos':
        productos = Producto.query.filter_by(genero=genero).all()
    else:
        productos = Producto.query.all()
    return jsonify([p.to_dict() for p in productos]), 200


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
