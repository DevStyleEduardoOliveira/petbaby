"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Send } from "lucide-react";

const WHATSAPP = "5551997535789";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const nome = String(form.get("nome") || "").trim();
    const telefone = String(form.get("telefone") || "").trim();
    const pet = String(form.get("pet") || "").trim();
    const especie = String(form.get("especie") || "");
    const servico = String(form.get("servico") || "");
    const data = String(form.get("data") || "");
    const endereco = String(form.get("endereco") || "").trim();
    const observacoes = String(form.get("observacoes") || "").trim();

    if (!nome || !telefone || !pet || !servico) {
      setStatus("Preencha os campos obrigatórios para continuar.");
      return;
    }

    const mensagem = [
      "Olá! Vim pelo site da PETBABY e gostaria de solicitar um atendimento.",
      "",
      `Responsável: ${nome}`,
      `Telefone: ${telefone}`,
      `Nome do pet: ${pet}`,
      `Espécie: ${especie || "Não informado"}`,
      `Serviço desejado: ${servico}`,
      `Data de preferência: ${data || "A combinar"}`,
      `Endereço para busca: ${endereco || "A combinar"}`,
      `Observações: ${observacoes || "Nenhuma"}`,
      "",
      "Gostaria de confirmar disponibilidade e detalhes do atendimento.",
    ].join("\n");

    setStatus("Abrindo o WhatsApp para enviar sua solicitação...");

    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span className="eyebrow">VAMOS CONVERSAR?</span>
        <h3>Solicite um atendimento</h3>
        <p>Conte um pouquinho sobre seu pet. Vamos conversar pelo WhatsApp.</p>
      </div>

      <div className="form-grid">
        <label>
          Seu nome *
          <input name="nome" placeholder="Nome do responsável" required />
        </label>

        <label>
          Seu WhatsApp *
          <input name="telefone" type="tel" placeholder="(51) 99999-9999" required />
        </label>

        <label>
          Nome do pet *
          <input name="pet" placeholder="Como ele se chama?" required />
        </label>

        <label>
          Espécie
          <select name="especie" defaultValue="">
            <option value="">Selecione</option>
            <option value="Cachorro">Cachorro</option>
            <option value="Gato">Gato</option>
            <option value="Outro">Outro</option>
          </select>
        </label>

        <label className="form-full">
          Qual serviço você procura? *
          <select name="servico" defaultValue="" required>
            <option value="" disabled>Selecione um serviço</option>
            <option value="Banho">Banho</option>
            <option value="Tosa">Tosa</option>
            <option value="Banho e tosa">Banho e tosa</option>
            <option value="Higiene e cuidados">Higiene e cuidados</option>
            <option value="Quero orientação">Quero orientação</option>
          </select>
        </label>

        <label>
          Data de preferência
          <input name="data" type="date" />
        </label>

        <label>
          Endereço para busca
          <input name="endereco" placeholder="Rua, bairro e número" />
        </label>

        <label className="form-full">
          Informações adicionais
          <textarea
            name="observacoes"
            rows={3}
            placeholder="Conte sobre o porte do pet, cuidados especiais ou outras informações..."
          />
        </label>
      </div>

      {status && (
        <p className="form-status" role="status">
          <CheckCircle2 size={17} /> {status}
        </p>
      )}

      <button className="button button-primary form-submit" type="submit">
        Enviar solicitação pelo WhatsApp <Send size={17} />
      </button>
      <small className="form-privacy">
        Sua solicitação será encaminhada diretamente para o WhatsApp da PETBABY.
      </small>
    </form>
  );
}
