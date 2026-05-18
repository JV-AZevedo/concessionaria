from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import mysql.connector

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
def conectar():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="joao0708",
        database="concessionaria"
    )
class Carro(BaseModel):
    modelo: str
    valorI: float
    valor: float
@app.post("/concessionaria")
def cadastrar_carro(carro: Carro):

    conexao = conectar()
    cursor = conexao.cursor()

    sql = """
        INSERT INTO carros(modelo, valorI, valor)
        VALUES (%s, %s, %s)
    """

    valores = (
        carro.modelo,
        carro.valorI,
        carro.valor
    )

    cursor.execute(sql, valores)

    conexao.commit()

    cursor.close()
    conexao.close()

    return {"mensagem": "Carro cadastrado com sucesso!"}
@app.get("/concessionaria")
def listar_carros():

    conexao = conectar()
    cursor = conexao.cursor(dictionary=True)

    cursor.execute("""
        SELECT id, modelo, valorI, valor
        FROM carros
        ORDER BY id DESC
    """)
    carros = cursor.fetchall()
    cursor.close()
    conexao.close()
    return carros