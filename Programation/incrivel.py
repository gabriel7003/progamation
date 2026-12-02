from flask import Flask, jsonify, request
from flask_cors import CORS
import json
import os

app = Flask(__name__)
CORS(app)

ARQUIVO = "cadastro.json"

def salvar(lista):
    lista_total = []
    if os.path.exists(ARQUIVO):
        with open(ARQUIVO, "r") as arquivo:
            lista_total = json.load(arquivo)

    lista_total.append(lista)

    with open(ARQUIVO, "w", encoding="utf-8") as a:
        return json.dump(lista_total, a)

@app.route("/cadastro", methods=["POST"])
def adicionar_aluno():
    dados = request.get_json()

    salvar(dados)
    return jsonify({"mensagem": "Alçuno salvo"}), 201


@app.route("/login", methods=["POST"])
def login():
    dados = request.get_json()

    lista = []

    if os.path.exists(ARQUIVO):
        with open(ARQUIVO, "r", encoding="utf-8") as arquivo:
            lista = json.load(arquivo)

    for usuario in lista:
        if usuario["email"] == dados["email"].lower():

            if usuario["senha"] == dados["senha"]:
                return jsonify({"mensagem": "login realizado. Seja Bem-vindo, senhor Presidente."})

    return jsonify({"mensagem": "tem algo errado ai hein"}), 401

if __name__ == "__main__":
    app.run(debug=True, port=5000)