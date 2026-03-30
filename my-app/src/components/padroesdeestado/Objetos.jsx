import { useState } from "react";

function Objetos() {

    const [form, setForm] = useState({ nome: '', email: '', cpf: '', idade: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    return (
        <div>
            <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} />
            <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
            <input name="cpf" placeholder="CPF" value={form.cpf} onChange={handleChange} />
            <input name="idade" placeholder="Idade" value={form.idade} onChange={handleChange} />

            <p>Nome: {form.nome}</p>
            <p>Email: {form.email}</p>
            <p>CPF: {form.cpf}</p>
            <p>CPF: {form.idade}</p>

        </div>
    );
}

export default Objetos;