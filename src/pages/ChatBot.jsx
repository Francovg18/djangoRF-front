import React, { useState, useRef, useEffect } from "react";
import { Building2, Send, X, Maximize2, Minimize2, Home, Phone, Settings } from "lucide-react";

export default function ChatBot() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", content: "¡Hola! 👋 Soy Nathan, tu asistente virtual de City Lights. ¿En qué puedo ayudarte hoy?" }
  ]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const bottomRef = useRef(null);

  // 🔹 Guardamos el sessionId en localStorage para mantener la conversación
  const [sessionId, setSessionId] = useState(() => {
    const saved = localStorage.getItem("chat_session_id");
    if (saved) return saved;
    const newId = `session_${Math.random().toString(36).substring(2, 12)}`;
    localStorage.setItem("chat_session_id", newId);
    return newId;
  });

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(userText) {
    if (!userText.trim()) return;
    const userMsg = { role: "user", content: userText };
    setMessages(m => [...m, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("https://proyectobr.app.n8n.cloud/webhook/b9cd3ea5-c3be-41ad-a803-d7b363129836/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          chatInput: userText,
          sessionId, // 👈 usamos el mismo ID siempre
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const reply = data.output || data.reply || data.message || "Respuesta recibida";
        setMessages(m => [...m, { role: "assistant", content: reply }]);
      } else {
        throw new Error("Servidor no disponible");
      }

    } catch (err) {
      console.warn("⚠️ Error de conexión:", err.message);
      setMessages(m => [...m, { 
        role: "assistant", 
        content: "Lo siento, estoy teniendo problemas de conexión. Por favor, intenta nuevamente en unos momentos o contáctanos al +591 2-1234567." 
      }]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    sendMessage(input);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative bg-gradient-to-br from-cyan-500 via-blue-500 to-blue-600 text-white rounded-full shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-110 p-4 flex items-center gap-3"
        >
          <Building2 className="w-6 h-6 animate-pulse" />
          <span className="font-medium pr-2">¿Necesitas ayuda?</span>
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-amber-500 rounded-full animate-ping" />
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-amber-500 rounded-full" />
        </button>
      )}

      {isOpen && (
        <div 
          className={`bg-white rounded-2xl shadow-2xl transition-all duration-300 flex flex-col ${
            isExpanded ? 'w-[500px] h-[650px]' : 'w-[380px] h-[550px]'
          }`}
        >
          <div className="bg-gradient-to-r from-cyan-500 via-blue-500 to-blue-600 rounded-t-2xl p-4 flex items-center justify-between text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-cyan-300 rounded-full blur-3xl" />
            </div>
            <div className="relative flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-full backdrop-blur-md">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">City Lights</h3>
                <div className="flex items-center gap-2 text-xs text-cyan-100">
                  <div className="w-2 h-2 bg-cyan-300 rounded-full animate-pulse" />
                  Asistencia 24/7
                </div>
              </div>
            </div>
            <div className="relative flex items-center gap-2">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="hover:bg-white/20 p-2 rounded-lg transition-colors"
                title={isExpanded ? "Minimizar" : "Expandir"}
              >
                {isExpanded ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/20 p-2 rounded-lg transition-colors"
                title="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="px-4 pt-3 pb-2 bg-gradient-to-b from-cyan-50 to-white border-b">
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => sendMessage("Horarios de atención")}
                className="text-xs bg-white hover:bg-cyan-50 text-cyan-700 px-3 py-1.5 rounded-full border border-cyan-200 transition-colors flex items-center gap-1"
              >
                <Home className="w-3 h-3" /> Horarios
              </button>
              <button
                onClick={() => sendMessage("Contacto de emergencia")}
                className="text-xs bg-white hover:bg-cyan-50 text-cyan-700 px-3 py-1.5 rounded-full border border-cyan-200 transition-colors flex items-center gap-1"
              >
                <Phone className="w-3 h-3" /> Emergencias
              </button>
              <button
                onClick={() => sendMessage("Servicios disponibles")}
                className="text-xs bg-white hover:bg-cyan-50 text-cyan-700 px-3 py-1.5 rounded-full border border-cyan-200 transition-colors flex items-center gap-1"
              >
                <Settings className="w-3 h-3" /> Servicios
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-white to-cyan-50/30">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center mr-2 flex-shrink-0 shadow-lg">
                    <Building2 className="w-4 h-4 text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[75%] p-3 rounded-2xl shadow-md ${
                    m.role === "user"
                      ? "bg-gradient-to-br from-cyan-600 to-blue-600 text-white rounded-br-sm"
                      : "bg-white text-gray-800 rounded-bl-sm border border-cyan-100"
                  }`}
                >
                  <div className="text-sm whitespace-pre-line leading-relaxed">{m.content}</div>
                </div>
                {m.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-400 to-slate-500 flex items-center justify-center ml-2 flex-shrink-0 shadow-lg text-white font-bold text-xs">
                    TÚ
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center mr-2 shadow-lg">
                  <Building2 className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white p-3 rounded-2xl rounded-bl-sm shadow-md border border-cyan-100">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                    <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="p-4 bg-white border-t border-gray-100 rounded-b-2xl">
            <div className="flex gap-2">
              <input
                className="flex-1 border-2 border-cyan-200 rounded-full px-4 py-2.5 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all text-sm placeholder:text-gray-400"
                placeholder="Escribe tu consulta... 🏢"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={loading}
              />
              <button
                onClick={handleSubmit}
                className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white p-2.5 rounded-full hover:from-cyan-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-cyan-500/50 flex-shrink-0"
                disabled={loading}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <div className="text-center mt-2 text-xs text-gray-400">
              Administración City Lights
            </div>
          </div>
        </div>
      )}
    </div>
  );
}