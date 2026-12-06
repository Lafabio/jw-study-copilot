import fs from 'node:fs';
import path from 'node:path';

const todasPath = './cache/todas_semanas_full.json';
const todasSemanas = JSON.parse(fs.readFileSync(todasPath, 'utf8'));

const htmlTemplate = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
  <meta http-equiv="Pragma" content="no-cache">
  <meta http-equiv="Expires" content="0">
  <title>JW Library - Reuniões</title>
  <link rel="manifest" href="./manifest.json">
  <meta name="theme-color" content="#4a3b69">
  <link rel="icon" type="image/svg+xml" href="./icon.svg">
  <script src="https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js"></script>
  <style>
    /* Estilos Oficiais do JW Library */
    :root {
      --jw-purple: #4a3b69;
      --jw-purple-dark: #3b2e55;
      --jw-purple-light: #6b588e;
      --jw-tesouros: #596b7a;
      --jw-ministerio: #c57e00;
      --jw-vidacrista: #9e2a2b;
      --jw-bg-reader: #fcfcfc;
      --jw-text: #212529;
      --jw-text-muted: #6c757d;
      --jw-border: #e9ecef;
      --jw-study-pane: #f8f9fa;
    }

    body {
      background-color: var(--jw-bg-reader);
      color: var(--jw-text);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    }

    .jw-article p {
      line-height: 1.68;
      font-size: 1.01rem;
      margin-bottom: 0.85rem;
    }

    .cantico-card {
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      border-left: 4px solid #4a3b69;
    }

    ::-webkit-scrollbar { width: 5px; height: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 9999px; }
    .drawer-transition { transition: transform 0.25s ease-in-out; }
  </style>
</head>
<body class="min-h-screen flex flex-col antialiased">

  <!-- ================= TOP APP BAR (CABEÇALHO ROXO DO JW LIBRARY #4A3B69) ================= -->
  <header class="bg-[#4a3b69] text-white sticky top-0 z-40 shadow-md">
    <div class="px-4 py-2.5 flex items-center justify-between">
      
      <!-- Lado Esquerdo: Ícone da Publicação + Título da Seção -->
      <div class="flex items-center space-x-3">
        <div class="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center text-sm shadow-xs select-none">
          📖
        </div>
        <div class="flex items-center gap-2">
          <h1 class="text-base font-semibold tracking-wide text-white">Reuniões</h1>
          <span id="badge-cloud-status" class="hidden sm:inline-flex items-center gap-1 text-[10px] bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 px-2 py-0.5 rounded-full font-semibold">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Supabase Nuvem
          </span>
        </div>
      </div>

      <!-- Lado Direito: Ações (Seletor Perfil Adulto/Criança & Conta & Salvar & Configurações) -->
      <div class="flex items-center space-x-1.5 sm:space-x-2">
        
        <!-- Seletor Rápido: 👤 Adulto | 🧒 Criança -->
        <div id="seletor-modo-perfil" class="flex items-center bg-black/25 p-0.5 rounded-lg border border-white/15 text-xs font-semibold shadow-xs">
          <button id="btn-perfil-adulto" onclick="alternarPerfilEstudo('adulto')" title="Perfil Adulto (Respostas completas de 30-45s)" class="px-2 py-1 rounded-md transition text-xs font-semibold flex items-center gap-1 bg-white text-[#4a3b69] shadow-xs">
            <span>👤</span> <span class="hidden sm:inline">Adulto</span>
          </button>
          <button id="btn-perfil-crianca" onclick="alternarPerfilEstudo('crianca')" title="Perfil Criança (Respostas curtas e simples de 15-20s)" class="px-2 py-1 rounded-md transition text-xs font-semibold flex items-center gap-1 text-white/80 hover:text-white">
            <span>🧒</span> <span class="hidden sm:inline">Criança</span>
          </button>
        </div>

        <button onclick="abrirModalAuthOuPerfil()" id="btn-auth-header" title="Minha Conta & Anotações" class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition text-xs font-semibold text-white shadow-xs">
          <span id="icon-auth-status">👤</span>
          <span id="txt-nome-perfil" class="max-w-[75px] sm:max-w-[110px] truncate">Entrar</span>
        </button>

        <button onclick="salvarTudo()" title="Salvar Anotações na Nuvem" class="p-2 rounded-lg hover:bg-white/10 transition text-white">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"></path>
          </svg>
        </button>

        <button onclick="abrirModalConfig()" title="Configurações (Supabase & Gemini)" class="p-2 rounded-lg hover:bg-white/10 transition text-white">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
        </button>
      </div>
    </div>

    <!-- Sub-Barra: Abas Oficiais das Reuniões (VIDA E MINISTÉRIO | A SENTINELA | 🤟 LIBRAS) -->
    <div class="flex border-t border-white/15 px-2 bg-[#3f315a] overflow-x-auto">
      <button onclick="alternarModoReuniao('meio_semana')" id="tab-meio-semana" class="flex-1 py-2.5 text-[11px] sm:text-xs font-bold text-center border-b-2 border-white text-white transition whitespace-nowrap px-1.5">
        VIDA E MINISTÉRIO
      </button>
      <button onclick="alternarModoReuniao('sentinela')" id="tab-sentinela" class="flex-1 py-2.5 text-[11px] sm:text-xs font-bold text-center border-b-2 border-transparent text-white/70 hover:text-white transition whitespace-nowrap px-1.5">
        A SENTINELA
      </button>
      <button onclick="alternarModoReuniao('libras')" id="tab-libras" class="flex-1 py-2.5 text-[11px] sm:text-xs font-bold text-center border-b-2 border-transparent text-white/70 hover:text-white transition whitespace-nowrap px-1.5 flex items-center justify-center gap-1">
        <span>🤟</span> LIBRAS
        <span id="badge-tab-libras-ativo" class="hidden text-[9px] bg-emerald-400 text-emerald-950 px-1.5 py-0.2 rounded-full font-extrabold">ON</span>
      </button>
    </div>
  </header>

  <!-- Banner Informativo do Modo Criança Ativo -->
  <div id="banner-modo-crianca" class="hidden bg-amber-100 border-b border-amber-300 px-4 py-2 flex items-center justify-between text-xs text-amber-900 font-semibold shadow-2xs">
    <div class="flex items-center gap-2">
      <span class="text-base">🧒🎈</span>
      <span><strong>Perfil Criança Ativo:</strong> As respostas da IA serão bem curtinhas (1 a 2 frases), simples e fáceis de falar no microfone!</span>
    </div>
    <button onclick="alternarPerfilEstudo('adulto')" class="text-[11px] underline hover:text-amber-950 font-bold shrink-0 ml-2">Voltar para Adulto</button>
  </div>

  <!-- Banner Informativo do Modo Preparação em Libras Ativo -->
  <div id="banner-modo-libras" class="hidden bg-emerald-100 border-b border-emerald-300 px-4 py-2 flex items-center justify-between text-xs text-emerald-950 font-semibold shadow-2xs gap-2">
    <div class="flex items-center gap-2 flex-wrap">
      <span class="text-base">🤟</span>
      <span><strong>Modo Preparação em Libras (Glosas) Ativo:</strong> Respostas resumidas em <strong>GLOSAS</strong> • Fonte oficial: <a href="https://www.jw.org/bzs/" target="_blank" rel="noopener noreferrer" class="underline font-bold text-emerald-800 hover:text-emerald-950">jw.org/bzs</a></span>
    </div>
    <button onclick="alternarModoLibras(false)" class="text-[11px] underline hover:text-emerald-900 font-bold shrink-0 ml-2 cursor-pointer">Desativar Libras</button>
  </div>

    <!-- Barra de Navegação de Semanas & Salto Rápido de Conteúdo -->
    <div class="bg-[#f1f3f5] text-[#212529] px-3 sm:px-6 py-2 flex items-center justify-between text-xs font-semibold border-b border-[#dee2e6] gap-2">
      <!-- Navegação de Semanas -->
      <div class="flex items-center gap-1 min-w-0">
        <button onclick="mudarSemanaRelativa(-1)" title="Semana anterior" class="p-1 px-2 rounded hover:bg-black/5 text-[#4a3b69] font-bold text-sm">◀</button>
        <div class="flex items-center gap-1 min-w-0">
          <span class="text-[#6c757d] hidden xs:inline">Semana:</span>
          <select id="seletor-semana" onchange="selecionarSemana(this.value, true)" class="bg-transparent font-bold text-[#4a3b69] focus:outline-none cursor-pointer max-w-[130px] sm:max-w-none truncate"></select>
        </div>
        <button onclick="mudarSemanaRelativa(1)" title="Próxima semana" class="p-1 px-2 rounded hover:bg-black/5 text-[#4a3b69] font-bold text-sm">▶</button>
      </div>

      <!-- Salto Rápido / Índice de Parágrafos ou Partes -->
      <div class="flex items-center gap-1.5 shrink-0">
        <select id="seletor-salto-rapido" onchange="saltarParaSecao(this.value)" class="bg-white border border-[#dee2e6] rounded-md px-2 py-1 text-xs font-semibold text-[#4a3b69] focus:outline-none focus:ring-1 focus:ring-[#4a3b69] cursor-pointer shadow-2xs">
          <option value="">📑 Ir para...</option>
        </select>
      </div>
    </div>
  </header>

  <!-- ================= LAYOUT PRINCIPAL (CORPO DO LEITOR + PAINEL DE ESTUDO LATERAL) ================= -->
  <div class="flex flex-1 overflow-hidden relative">
    
    <div id="drawer-backdrop" onclick="fecharPaineisMobile()" class="hidden fixed inset-0 bg-black/40 z-40 backdrop-blur-xs"></div>

    <!-- ÁREA CENTRAL DO LEITOR (ESTILO JW LIBRARY - LARGURA CONFORTÁVEL) -->
    <main id="leitor-principal" class="flex-1 overflow-y-auto px-4 sm:px-8 py-6 max-w-4xl mx-auto w-full jw-article">
      
      <!-- Cabeçalho da Publicação / Artigo -->
      <div id="cabecalho-materia" class="mb-6 pb-4 border-b border-[#dee2e6]">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-12 h-16 rounded bg-[#4a3b69] text-white flex flex-col items-center justify-center font-bold text-[10px] p-1 shadow-xs shrink-0">
            <span>JW</span>
            <span class="text-xs">📖</span>
          </div>
          <div>
            <span id="badge-tipo-pub" class="text-xs font-bold text-[#6c757d] uppercase tracking-wide">
              Apostila da Reunião
            </span>
            <h1 id="titulo-materia" class="text-xl sm:text-2xl font-bold text-[#212529] mt-0.5">
              Carregando...
            </h1>
            <p id="subtitulo-materia" class="text-xs sm:text-sm font-semibold text-[#4a3b69] mt-0.5">
              ...
            </p>
          </div>
        </div>
      </div>

      <!-- Conteúdo Dinâmico (Roteiro Completo com Assistente Integrado) -->
      <div id="conteudo-leitor" class="space-y-6">
      </div>

      <div class="h-16"></div>
    </main>

    <!-- Botão Flutuante: Voltar ao Topo -->
    <button id="btn-flutuante-topo" onclick="rolarParaTopo()" title="Voltar ao início" class="opacity-0 pointer-events-none fixed bottom-16 right-4 sm:bottom-6 sm:right-6 z-30 w-11 h-11 rounded-full bg-[#4a3b69] text-white shadow-xl flex items-center justify-center text-base font-bold hover:bg-[#3b2e55] active:scale-95 transition-all duration-300 border border-white/20">
      ↑
    </button>

  </div>

  <!-- ================= BARRA INFERIOR OFICIAL DO JW LIBRARY (MOBILE) ================= -->
  <nav class="lg:hidden bg-white border-t border-[#dee2e6] fixed bottom-0 inset-x-0 z-30 px-3 py-1.5 flex items-center justify-around text-[#6c757d]">
    <button onclick="rolarParaTopo()" class="flex flex-col items-center text-[10px] hover:text-[#4a3b69]">
      <span class="text-base">🏠</span>
      <span>Início</span>
    </button>
    <button onclick="abrirModalAuthOuPerfil()" class="flex flex-col items-center text-[10px] hover:text-[#4a3b69]">
      <span class="text-base">👤</span>
      <span id="txt-bottom-auth">Conta</span>
    </button>
    <button onclick="salvarTudo()" class="flex flex-col items-center text-[10px] hover:text-[#4a3b69]">
      <span class="text-base">💾</span>
      <span>Salvar</span>
    </button>
    <button onclick="abrirModalConfig()" class="flex flex-col items-center text-[10px] hover:text-[#4a3b69]">
      <span class="text-base">⚙️</span>
      <span>Ajustes</span>
    </button>
  </nav>

  <!-- ================= MODAL DE LOGIN / CADASTRO (SUPABASE AUTH) ================= -->
  <div id="modal-auth" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
    <div class="bg-white rounded-2xl max-w-sm w-full shadow-2xl border border-[#dee2e6] overflow-hidden">
      
      <!-- Cabeçalho -->
      <div class="bg-[#4a3b69] text-white px-5 py-4 flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          <span class="text-xl">🔐</span>
          <div>
            <h3 id="auth-modal-title" class="font-bold text-sm leading-tight">Acesso do Usuário</h3>
            <p class="text-[10px] text-purple-200">Sincronize suas anotações no celular e PC</p>
          </div>
        </div>
        <button onclick="fecharModalAuth()" class="text-white/80 hover:text-white text-lg">✕</button>
      </div>

      <!-- Abas de Alternância: Entrar vs Criar Conta -->
      <div class="flex border-b border-[#dee2e6] bg-[#f8f9fa]">
        <button onclick="alternarAbaAuth('login')" id="tab-auth-login" class="flex-1 py-2.5 text-xs font-bold text-center border-b-2 border-[#4a3b69] text-[#4a3b69] transition">
          Entrar na Conta
        </button>
        <button onclick="alternarAbaAuth('signup')" id="tab-auth-signup" class="flex-1 py-2.5 text-xs font-bold text-center border-b-2 border-transparent text-[#6c757d] hover:text-[#4a3b69] transition">
          Criar Nova Conta
        </button>
      </div>

      <!-- Formulários -->
      <div class="p-5 text-xs space-y-4">
        
        <div id="auth-feedback-msg" class="hidden p-2.5 rounded-lg text-xs font-medium"></div>

        <!-- FORMULÁRIO 1: LOGIN -->
        <form id="form-auth-login" onsubmit="fazerLogin(event)" class="space-y-3">
          <div>
            <label class="block font-semibold text-[#495057] mb-1">Usuário ou E-mail:</label>
            <input id="auth-login-email" type="text" placeholder="Ex: lafabio ou seu@email.com" autocomplete="username" required class="w-full p-2.5 bg-[#f8f9fa] border border-[#dee2e6] rounded-lg text-xs font-medium focus:outline-none focus:border-[#4a3b69]">
          </div>

          <div>
            <label class="block font-semibold text-[#495057] mb-1">Sua Senha:</label>
            <input id="auth-login-password" type="password" placeholder="Sua senha secreta" autocomplete="current-password" required class="w-full p-2.5 bg-[#f8f9fa] border border-[#dee2e6] rounded-lg text-xs focus:outline-none focus:border-[#4a3b69]">
          </div>

          <button id="btn-auth-submit" type="submit" class="w-full py-2.5 rounded-lg bg-[#4a3b69] hover:bg-[#3b2e55] text-white font-bold text-xs transition shadow-2xs">
            Entrar na Minha Conta
          </button>
        </form>

        <!-- FORMULÁRIO 2: CADASTRO -->
        <form id="form-auth-signup" onsubmit="fazerCadastro(event)" class="hidden space-y-3">
          <div>
            <label class="block font-semibold text-[#495057] mb-1">Seu Nome / Apelido:</label>
            <input id="auth-signup-nome" type="text" placeholder="Ex: Lafabio" class="w-full p-2.5 bg-[#f8f9fa] border border-[#dee2e6] rounded-lg text-xs font-medium focus:outline-none focus:border-[#4a3b69]">
          </div>

          <div>
            <label class="block font-semibold text-[#495057] mb-1">Escolha um Usuário ou E-mail:</label>
            <input id="auth-signup-email" type="text" placeholder="Ex: lafabio ou seu@email.com" autocomplete="username" class="w-full p-2.5 bg-[#f8f9fa] border border-[#dee2e6] rounded-lg text-xs font-medium focus:outline-none focus:border-[#4a3b69]">
          </div>

          <div>
            <label class="block font-semibold text-[#495057] mb-1">Criar Senha (mínimo 6 dígitos):</label>
            <input id="auth-signup-password" type="password" placeholder="Crie uma senha de acesso" minlength="6" autocomplete="new-password" class="w-full p-2.5 bg-[#f8f9fa] border border-[#dee2e6] rounded-lg text-xs focus:outline-none focus:border-[#4a3b69]">
          </div>

          <button id="btn-signup-submit" type="submit" class="w-full py-2.5 rounded-lg bg-[#4a3b69] hover:bg-[#3b2e55] text-white font-bold text-xs transition shadow-2xs">
            Criar Minha Conta Grátis
          </button>
        </form>

        <div class="pt-2 border-t border-[#dee2e6] text-center">
          <button type="button" onclick="fecharModalAuth()" class="text-[#6c757d] hover:text-[#212529] font-medium text-[11px]">
            Continuar sem login (modo visitante local)
          </button>
        </div>

      </div>
    </div>
  </div>

  <!-- ================= MODAL DE CONTA / PERFIL CONECTADO ================= -->
  <div id="modal-perfil" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
    <div class="bg-white rounded-2xl max-w-sm w-full shadow-2xl border border-[#dee2e6] overflow-hidden">
      
      <div class="bg-[#4a3b69] text-white px-5 py-3.5 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="text-lg">👤</span>
          <h3 class="font-bold text-sm">Minha Conta</h3>
        </div>
        <button onclick="fecharModalPerfil()" class="text-white/80 hover:text-white text-lg">✕</button>
      </div>

      <div class="p-5 space-y-4 text-xs">
        <div class="flex items-center gap-3 p-3 bg-purple-50 rounded-xl border border-purple-100">
          <div class="w-10 h-10 rounded-full bg-[#4a3b69] text-white font-bold flex items-center justify-center text-sm shadow-xs shrink-0">
            <span id="txt-perfil-iniciais">LA</span>
          </div>
          <div class="min-w-0">
            <p id="txt-perfil-display-nome" class="font-bold text-[#212529] truncate">Lafabio</p>
            <p id="txt-perfil-email" class="text-[11px] text-[#6c757d] truncate font-mono">lafabio@jwstudy.local</p>
            <span class="inline-flex items-center gap-1 text-[10px] text-emerald-700 font-semibold mt-0.5">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Conectado na Nuvem
            </span>
          </div>
        </div>

        <!-- Opções de Perfil de Resposta (Adulto / Criança) -->
        <div class="p-3 bg-[#f8f9fa] rounded-xl border border-[#dee2e6] space-y-2">
          <div class="flex items-center justify-between">
            <span class="font-semibold text-[#495057] flex items-center gap-1.5">
              <span>🎯</span> Perfil de Resposta da IA:
            </span>
            <span id="badge-perfil-modal" class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-[#4a3b69]">Adulto</span>
          </div>
          <div class="grid grid-cols-2 gap-2 pt-1">
            <button type="button" onclick="alternarPerfilEstudo('adulto')" id="card-sel-adulto" class="p-2.5 rounded-lg border text-left transition flex flex-col gap-1 border-[#4a3b69] bg-purple-50 ring-2 ring-purple-400">
              <div class="flex items-center gap-1.5 font-bold text-[#212529]">
                <span>👤</span> Adulto
              </div>
              <p class="text-[10px] text-[#6c757d] leading-tight">Respostas completas (30-45s) com raciocínio aprofundado.</p>
            </button>
            <button type="button" onclick="alternarPerfilEstudo('crianca')" id="card-sel-crianca" class="p-2.5 rounded-lg border text-left transition flex flex-col gap-1 border-[#dee2e6] bg-white">
              <div class="flex items-center gap-1.5 font-bold text-[#212529]">
                <span>🧒</span> Criança
              </div>
              <p class="text-[10px] text-[#6c757d] leading-tight">Respostas bem curtinhas (1-2 frases) e palavras simples.</p>
            </button>
          </div>
        </div>

        <div class="p-3 bg-[#f8f9fa] rounded-xl border border-[#dee2e6] space-y-1.5">
          <p class="font-semibold text-[#495057] flex items-center gap-1.5">
            <span>☁️</span> Sincronização Automática
          </p>
          <p class="text-[11px] text-[#6c757d] leading-relaxed">
            Todas as suas anotações, esboços e respostas do Gemini ficam protegidos e salvos na nuvem exclusivamente para a sua conta.
          </p>
        </div>

        <div class="flex items-center justify-between pt-2 border-t border-[#dee2e6] gap-2">
          <button onclick="fazerLogout()" class="px-3 py-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold transition flex items-center gap-1.5 border border-rose-200">
            <span>🚪</span> Sair da Conta
          </button>
          
          <button onclick="fecharModalPerfil()" class="px-4 py-2 rounded-lg bg-[#4a3b69] hover:bg-[#3b2e55] text-white font-bold transition">
            Fechar
          </button>
        </div>

      </div>
    </div>
  </div>

  <!-- ================= MODAL DE CONFIGURAÇÕES (SUPABASE & GEMINI) ================= -->
  <div id="modal-config" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
    <div class="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-[#dee2e6] overflow-hidden">
      
      <div class="bg-[#4a3b69] text-white px-5 py-3.5 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="text-lg">⚙️</span>
          <h3 class="font-bold text-sm">Configurações & Conexões</h3>
        </div>
        <button onclick="fecharModalConfig()" class="text-white/80 hover:text-white text-lg">✕</button>
      </div>

      <div class="p-5 space-y-4 text-xs">
        <!-- Status de Conexões -->
        <div class="space-y-2">
          <span class="font-bold text-[#6c757d] uppercase tracking-wider block">Status dos Serviços</span>
          
          <div class="flex items-center justify-between p-2.5 rounded-lg bg-[#f8f9fa] border border-[#e9ecef]">
            <div class="flex items-center gap-2">
              <span class="text-base">⚡</span>
              <div>
                <p class="font-bold text-[#212529]">Supabase Cloud Database</p>
                <p id="status-txt-supabase" class="text-[11px] text-emerald-600 font-semibold">Conectado (meetings_cache & user_notes)</p>
              </div>
            </div>
            <span id="badge-supa" class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          </div>

          <div class="flex items-center justify-between p-2.5 rounded-lg bg-[#f8f9fa] border border-[#e9ecef]">
            <div class="flex items-center gap-2">
              <span class="text-base">✦</span>
              <div>
                <p class="font-bold text-[#212529]">Google Gemini Copilot</p>
                <p id="status-txt-gemini" class="text-[11px] text-emerald-600 font-semibold">Modelo ativo: gemini-3.5-flash</p>
              </div>
            </div>
            <span id="badge-gemini" class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          </div>
        </div>

        <!-- Campos de Configuração -->
        <div class="space-y-3 pt-2 border-t border-[#dee2e6]">
          <div>
            <label class="block font-semibold text-[#495057] mb-1">Chave API do Gemini (Google AI Studio):</label>
            <input id="cfg-gemini-key" type="password" placeholder="Chave do Gemini..." class="w-full p-2 bg-[#f8f9fa] border border-[#dee2e6] rounded-lg text-xs font-mono focus:outline-none focus:border-[#4a3b69]">
          </div>

          <div>
            <label class="block font-semibold text-[#495057] mb-1">Supabase URL:</label>
            <input id="cfg-supa-url" type="text" placeholder="https://....supabase.co" class="w-full p-2 bg-[#f8f9fa] border border-[#dee2e6] rounded-lg text-xs font-mono focus:outline-none focus:border-[#4a3b69]">
          </div>

          <div>
            <label class="block font-semibold text-[#495057] mb-1">Supabase Anon Key:</label>
            <input id="cfg-supa-key" type="password" placeholder="sb_publishable_..." class="w-full p-2 bg-[#f8f9fa] border border-[#dee2e6] rounded-lg text-xs font-mono focus:outline-none focus:border-[#4a3b69]">
          </div>
        </div>

        <!-- Sincronização de Versão e Limpeza de Cache -->
        <div class="p-3 bg-[#f8f9fa] border border-[#dee2e6] rounded-xl flex items-center justify-between gap-2">
          <div>
            <p class="font-bold text-[#212529] text-xs">Sincronizar Versão (Celular/PC)</p>
            <p class="text-[10px] text-[#6c757d]">Força o recarregamento da versão mais recente</p>
          </div>
          <button onclick="forcarAtualizacaoApp()" class="px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold transition flex items-center gap-1 text-[11px] shrink-0 shadow-3xs">
            🔄 Sincronizar App
          </button>
        </div>

        <div id="msg-teste-conexao" class="hidden p-2.5 rounded-lg text-xs"></div>

        <div class="flex items-center justify-between pt-3 border-t border-[#dee2e6]">
          <button onclick="testarConexoes()" class="px-3 py-1.5 rounded-lg bg-[#f1f3f5] hover:bg-[#e9ecef] text-[#4a3b69] font-bold transition">
            Testar Conexões
          </button>
          
          <div class="flex items-center gap-2">
            <button onclick="fecharModalConfig()" class="px-3 py-1.5 rounded-lg text-[#6c757d] hover:bg-gray-100 font-semibold transition">
              Fechar
            </button>
            <button onclick="salvarConfiguracoes()" class="px-4 py-1.5 rounded-lg bg-[#4a3b69] hover:bg-[#3b2e55] text-white font-bold transition">
              Salvar
            </button>
          </div>
        </div>

      </div>
    </div>
  </div>

  <!-- ================= MODAL LIGHTBOX DE IMAGENS ================= -->
  <div id="modal-imagem" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs cursor-pointer" onclick="fecharImagemModal()">
    <div class="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl cursor-default" onclick="event.stopPropagation()">
      <div class="absolute top-3 right-3 z-10">
        <button onclick="fecharImagemModal()" class="w-8 h-8 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black transition text-sm">✕</button>
      </div>
      <img id="img-modal-src" src="" class="w-full max-h-[75vh] object-contain bg-black/5">
      <div id="img-modal-caption" class="p-4 text-xs text-[#495057] italic leading-relaxed border-t border-[#dee2e6] bg-white"></div>
    </div>
  </div>

  <script>
    // CONFIGURAÇÃO SUPABASE DA NUVEM
    const SUPABASE_CONFIG = {
      url: localStorage.getItem('supabase_url') || 'https://jjmjjlvpaxafxpebvrwb.supabase.co',
      key: localStorage.getItem('supabase_key') || 'sb_publishable_B5LuMRBbudUuwdEkgH5Vkw_BOqHt6re'
    };

    // CHAVE GEMINI (Pode ser configurada pelo usuário no botão de configurações ou via Vercel)
    const GEMINI_DEFAULT_KEY = '';

    // BANCO DE DADOS COMPLETO E OFICIAL (EXTRAÍDO DO JW.ORG)
    const bancoSemanasJW = ${JSON.stringify(todasSemanas, null, 2)};

    // Calcula automaticamente o número da semana ISO (1 a 53) e o ano com base na data do dispositivo
    function obterSemanaISO(d = new Date()) {
      const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
      const dayNum = date.getUTCDay() || 7;
      date.setUTCDate(date.getUTCDate() + 4 - dayNum);
      const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
      const weekNo = Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
      return { ano: date.getUTCFullYear(), semana: weekNo };
    }

    function obterSemanaAtualCalculada() {
      return obterSemanaISO().semana;
    }

    function resolverSemanaPadrao() {
      const semanaReal = obterSemanaAtualCalculada();
      if (bancoSemanasJW[semanaReal]) {
        return semanaReal;
      }
      const semanas = Object.keys(bancoSemanasJW).map(Number).sort((a,b) => a - b);
      if (semanas.length > 0) {
        const anteriores = semanas.filter(s => s <= semanaReal);
        if (anteriores.length > 0) return anteriores[anteriores.length - 1];
        return semanas[semanas.length - 1];
      }
      return 47;
    }

    let semanaAtiva = resolverSemanaPadrao();
    let modoAtual = "meio_semana";

    const coresSecao = {
      TESOUROS: { border: "border-[#596b7a]", text: "text-[#596b7a]", bgBadge: "bg-[#596b7a]", label: "TESOUROS DA PALAVRA DE DEUS" },
      MINISTERIO: { border: "border-[#c57e00]", text: "text-[#c57e00]", bgBadge: "bg-[#c57e00]", label: "FAÇA SEU MELHOR NO MINISTÉRIO" },
      VIDACRISTA: { border: "border-[#9e2a2b]", text: "text-[#9e2a2b]", bgBadge: "bg-[#9e2a2b]", label: "NOSSA VIDA CRISTÃ" }
    };

    // Inicialização da Página (Carregamento instantâneo)
    window.addEventListener('DOMContentLoaded', () => {
      try { inicializarPerfilUsuario(); } catch (e) { console.warn(e); }
      try { verificarDicaAssistente(); } catch (e) { console.warn(e); }
      try { configurarMonitorScroll(); } catch (e) { console.warn(e); }
      try { popularSeletorSemanas(); } catch (e) { console.warn(e); }

      // 1. Renderiza IMEDIATAMENTE com os dados locais para nunca travar na tela de carregamento
      try { selecionarSemana(43); } catch (e) { console.error('Erro ao renderizar semana:', e); }

      // 2. Sincroniza em segundo plano com a nuvem sem bloquear a renderização inicial
      sincronizarComSupabase().then(() => {
        try { popularSeletorSemanas(); } catch (e) {}
      }).catch(err => console.warn('Sync offline:', err));

      try { registrarServiceWorker(); } catch (e) {}
    });

    function popularSeletorSemanas() {
      const seletor = document.getElementById('seletor-semana');
      const valAtual = seletor.value || semanaAtiva;
      seletor.innerHTML = '';
      
      const semanas = Object.keys(bancoSemanasJW).map(Number).sort((a,b) => a - b);
      semanas.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s;
        const dados = bancoSemanasJW[s];
        const tit = dados?.meioSemana?.titulo || \`Semana \${s}\`;
        opt.innerText = \`\${tit} (Semana \${s}\${s === 43 ? ' - Atual' : ''})\`;
        seletor.appendChild(opt);
      });

      seletor.value = valAtual;
    }

    // Sincronização em tempo real com o Supabase ao iniciar
    async function sincronizarComSupabase() {
      try {
        const res = await fetch(\`\${SUPABASE_CONFIG.url}/rest/v1/meetings_cache?select=*\`, {
          headers: {
            'apikey': SUPABASE_CONFIG.key,
            'Authorization': \`Bearer \${SUPABASE_CONFIG.key}\`
          }
        });
        if (res.ok) {
          const rows = await res.json();
          rows.forEach(r => {
            bancoSemanasJW[r.week_number] = r.content_json;
          });
          console.log(\`✅ Sincronizado com Supabase Nuvem: \${rows.length} semanas disponíveis.\`);
          document.getElementById('badge-cloud-status').classList.remove('hidden');
          // Re-renderiza a tela para garantir que novos campos (como livroEstudo) apareçam imediatamente
          if (modoAtual === 'meio_semana') {
            renderizarMeioSemana();
          } else if (modoAtual === 'sentinela') {
            renderizarSentinela();
          } else if (modoAtual === 'libras') {
            renderizarLibras();
          }
        }
      } catch (e) {
        console.warn('Operando com base de dados local offline.');
      }
    }

    function rolarParaTopo(instant = false) {
      const leitor = document.getElementById('leitor-principal') || document.querySelector('main');
      if (leitor) {
        leitor.scrollTo({ top: 0, behavior: instant ? 'auto' : 'smooth' });
      }
    }

    function configurarMonitorScroll() {
      const leitor = document.getElementById('leitor-principal') || document.querySelector('main');
      const btnTopo = document.getElementById('btn-flutuante-topo');
      if (!leitor || !btnTopo) return;

      leitor.addEventListener('scroll', () => {
        if (leitor.scrollTop > 300) {
          btnTopo.classList.remove('opacity-0', 'pointer-events-none');
          btnTopo.classList.add('opacity-100');
        } else {
          btnTopo.classList.add('opacity-0', 'pointer-events-none');
          btnTopo.classList.remove('opacity-100');
        }
      });
    }

    function popularSaltoRapido(itens) {
      const sel = document.getElementById('seletor-salto-rapido');
      if (!sel) return;
      sel.innerHTML = '<option value="">📑 Ir para...</option>';
      itens.forEach(item => {
        const opt = document.createElement('option');
        opt.value = item.id;
        opt.innerText = item.label;
        sel.appendChild(opt);
      });
    }

    function saltarParaSecao(id) {
      if (!id) return;
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      const sel = document.getElementById('seletor-salto-rapido');
      if (sel) sel.value = "";
    }

    function selecionarSemana(num) {
      semanaAtiva = parseInt(num);
      document.getElementById('seletor-semana').value = semanaAtiva;
      if (modoAtual === 'meio_semana') {
        renderizarMeioSemana();
      } else if (modoAtual === 'sentinela') {
        renderizarSentinela();
      } else if (modoAtual === 'libras') {
        renderizarLibras();
      }
      carregarNotasSalvas();
      rolarParaTopo(true);
    }

    function mudarSemanaRelativa(delta) {
      const semanas = Object.keys(bancoSemanasJW).map(Number).sort((a,b) => a - b);
      const idx = semanas.indexOf(semanaAtiva);
      const novoIdx = idx + delta;
      if (novoIdx >= 0 && novoIdx < semanas.length) {
        selecionarSemana(semanas[novoIdx]);
      }
    }

    function alternarModoReuniao(modo) {
      modoAtual = modo;
      const tabMeio = document.getElementById('tab-meio-semana');
      const tabSent = document.getElementById('tab-sentinela');
      const tabLibras = document.getElementById('tab-libras');

      const baseClass = "flex-1 py-2.5 text-[11px] sm:text-xs font-bold text-center border-b-2 border-transparent text-white/70 hover:text-white transition whitespace-nowrap px-1.5";
      const activeClass = "flex-1 py-2.5 text-[11px] sm:text-xs font-bold text-center border-b-2 border-white text-white transition whitespace-nowrap px-1.5";

      if (tabMeio) tabMeio.className = modo === 'meio_semana' ? activeClass : baseClass;
      if (tabSent) tabSent.className = modo === 'sentinela' ? activeClass : baseClass;
      if (tabLibras) tabLibras.className = (modo === 'libras' ? activeClass : baseClass) + " flex items-center justify-center gap-1";

      if (modo === 'meio_semana') {
        renderizarMeioSemana();
      } else if (modo === 'sentinela') {
        renderizarSentinela();
      } else if (modo === 'libras') {
        alternarModoLibras(true);
        renderizarLibras();
      }
      carregarNotasSalvas();
      fecharPaineisMobile();
      rolarParaTopo(true);
    }

    // ==========================================
    // RENDERIZADOR 1: VIDA E MINISTÉRIO CRISTÃOS
    // ==========================================
    function renderizarMeioSemana() {
      const dados = bancoSemanasJW[semanaAtiva]?.meioSemana;
      if (!dados) return;
      
      document.getElementById('badge-tipo-pub').innerText = "Apostila da Reunião";
      document.getElementById('titulo-materia').innerText = dados.titulo;
      document.getElementById('subtitulo-materia').innerText = dados.tema;

      const leitor = document.getElementById('conteudo-leitor');
      let html = '';

      // Abertura com Cântico
      html += \`
        <div id="abertura-reuniao" class="cantico-card rounded-xl p-4 shadow-2xs mb-4 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <span class="text-xl">🎵</span>
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-[#4a3b69]">Abertura da Reunião</h4>
              <p class="text-xs font-semibold text-[#212529] mt-0.5">\${dados.abertura?.cantico || "Cântico e oração | Comentários iniciais (1 min)"}</p>
            </div>
          </div>
          <span class="text-xs font-bold text-[#6c757d] bg-white px-2.5 py-1 rounded-md border border-[#dee2e6]">1 min</span>
        </div>
      \`;

      let ultimaSecao = '';

      dados.partes.forEach(p => {
        // Separador de Seção
        if (p.secao !== ultimaSecao) {
          ultimaSecao = p.secao;
          const conf = coresSecao[p.secao] || coresSecao.TESOUROS;

          // Se for Vida Cristã, mostra o Cântico do meio antes
          if (p.secao === 'VIDACRISTA' && dados.canticoMeio) {
            html += \`
              <div class="cantico-card rounded-xl p-4 shadow-2xs my-4 flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <span class="text-xl">🎵</span>
                  <div>
                    <h4 class="text-xs font-bold uppercase tracking-wider text-[#4a3b69]">Cântico Intermediário</h4>
                    <p class="text-xs font-semibold text-[#212529] mt-0.5">\${dados.canticoMeio}</p>
                  </div>
                </div>
              </div>
            \`;
          }

          html += \`
            <div class="mt-8 mb-4 border-b-2 \${conf.border} pb-1 flex items-center justify-between">
              <h2 class="text-xs sm:text-sm font-bold uppercase tracking-wider \${conf.text}">
                \${conf.label}
              </h2>
            </div>
          \`;
        }

        // Card da Parte da Reunião
        html += \`
          <div id="parte-\${p.id}" class="bg-white rounded-xl border border-[#e9ecef] p-4 sm:p-5 shadow-2xs mb-4">
            <div class="flex items-center justify-between mb-2">
              <h3 class="text-base font-bold text-[#212529]">\${p.titulo}</h3>
              <span class="text-xs font-bold text-[#6c757d] bg-[#f1f3f5] px-2 py-0.5 rounded">\${p.duracao}</span>
            </div>
            
            <div class="text-sm leading-relaxed text-[#495057] mb-3 whitespace-pre-line">\${p.texto}</div>

            \${p.imagem ? \`
              <div class="my-3 rounded-xl overflow-hidden border border-[#dee2e6] bg-[#f8f9fa] shadow-2xs">
                <img src="\${p.imagem.src}" alt="\${(p.imagem.caption || '').replace(/"/g, '&quot;')}" loading="lazy" class="w-full object-cover max-h-96 hover:opacity-95 transition cursor-pointer" onclick="abrirImagemModal('\${p.imagem.src}', '\${(p.imagem.caption || '').replace(/'/g, "\\\\'")}')">
                \${p.imagem.caption ? \`<p class="p-2.5 text-xs text-[#6c757d] italic leading-normal border-t border-[#dee2e6] bg-white">\${p.imagem.caption}</p>\` : ''}
              </div>
            \` : ''}

            \${p.id === 1 ? \`
              <!-- PAINEL DE DISCURSO DE 10 MINUTOS (ITEM 1 - TESOUROS DA PALAVRA DE DEUS) -->
              <div class="bg-[#f8f9fa] rounded-xl border border-[#dee2e6] p-3.5 sm:p-5 space-y-3 mt-3">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#dee2e6]">
                  <div>
                    <span class="text-[10px] font-bold text-[#596b7a] uppercase tracking-wider block">Discurso da Reunião (10 min)</span>
                    <h4 class="text-xs sm:text-sm font-bold text-[#212529] mt-0.5">\${p.titulo}</h4>
                  </div>
                  <button onclick="prepararDiscursoItem1('\${p.titulo.replace(/'/g, "\\\\'")}', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'nota-parte-1', this)" class="px-3.5 py-2 rounded-lg text-xs font-bold bg-[#4a3b69] text-white hover:bg-[#3b2e55] transition flex items-center gap-1.5 shadow-2xs shrink-0 self-start sm:self-auto">
                    <span>🎤</span> Gerar Esboço do Discurso (10 min)
                  </button>
                </div>

                <!-- Ferramentas Rápidas do Orador -->
                <div class="flex items-center gap-1.5 flex-wrap pt-0.5 text-xs">
                  <span class="text-[10px] font-bold text-[#6c757d] uppercase tracking-wider">Auxílio ao Orador:</span>
                  <button onclick="prepararSecaoDiscurso('introducao', '\${p.titulo.replace(/'/g, "\\\\'")}', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'nota-parte-1', this)" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-[#4a3b69] text-[#495057] hover:text-[#4a3b69] transition text-[11px] font-medium shadow-3xs" title="Ideias para uma introdução cativante">
                    🎯 Introdução cativante
                  </button>
                  <button onclick="prepararSecaoDiscurso('ilustracao', '\${p.titulo.replace(/'/g, "\\\\'")}', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'nota-parte-1', this)" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-[#4a3b69] text-[#495057] hover:text-[#4a3b69] transition text-[11px] font-medium shadow-3xs" title="Ilustrações práticas para este tema">
                    💡 Ilustrações práticas
                  </button>
                  <button onclick="prepararSecaoDiscurso('conclusao', '\${p.titulo.replace(/'/g, "\\\\'")}', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'nota-parte-1', this)" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-[#4a3b69] text-[#495057] hover:text-[#4a3b69] transition text-[11px] font-medium shadow-3xs" title="Conclusão motivadora com apelo">
                    🏁 Conclusão motivadora
                  </button>
                  <button onclick="aprofundarParagrafo('Como explicar a ideia principal de \\\${p.titulo.replace(/'/g, \\\"\\\\\\\\'\\\")} em Libras com Glosas?', '\\\${(p.texto || '').replace(/'/g, \\\"\\\\\\\\'\\\").replace(/\\\"/g, '&quot;').replace(/\\\\n/g, ' ')}', 'libras', 'nota-parte-1', this)" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-emerald-600 text-[#495057] hover:text-emerald-700 transition text-[11px] font-medium shadow-3xs" title="Orientar ideias em Libras com Glosas">
                    🤟 Libras (Glosas)
                  </button>
                  <button onclick="toggleDuvidaInline('parte-1')" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-[#4a3b69] text-[#495057] hover:text-[#4a3b69] transition text-[11px] font-medium shadow-3xs">
                    💬 Perguntar ao Gemini
                  </button>
                </div>

                <div id="box-duvida-parte-1" class="hidden pt-1">
                  <div class="flex items-center gap-2 bg-white rounded-lg border border-[#dee2e6] p-1.5 focus-within:ring-2 focus-within:ring-[#4a3b69]">
                    <input id="input-duvida-parte-1" type="text" placeholder="Pergunte ao Gemini algo sobre este discurso..." onkeydown="if(event.key==='Enter') enviarDuvidaInline('parte-1', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'nota-parte-1', this)" class="w-full text-xs px-2 bg-transparent focus:outline-none text-[#212529]">
                    <button onclick="enviarDuvidaInline('parte-1', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'nota-parte-1', this)" class="px-2.5 py-1 rounded-md bg-[#4a3b69] text-white text-xs font-bold hover:bg-[#3b2e55] shrink-0">
                      ➤
                    </button>
                  </div>
                </div>

                <div class="pt-2 border-t border-[#dee2e6]">
                  <div class="flex items-center justify-between mb-1 text-[11px] text-[#6c757d]">
                    <span class="font-bold">🎤 Esboço do Discurso (Começo, Meio e Fim):</span>
                    <button type="button" onclick="copiarTexto('nota-parte-1', this)" class="px-2 py-0.5 rounded bg-purple-50/70 hover:bg-purple-100 text-[#4a3b69] border border-purple-200 text-[11px] font-semibold transition flex items-center gap-1 shadow-3xs cursor-pointer">📋 Copiar Esboço</button>
                  </div>
                  <textarea id="nota-parte-1" placeholder="Toque em '🎤 Gerar Esboço do Discurso (10 min)' para preparar um esboço completo com Começo, Meio e Fim baseado na matéria e nos textos indicados..." oninput="autoSalvarNotaLocal(this.id)" class="w-full text-xs p-3 rounded-lg border border-[#dee2e6] bg-white focus:outline-none focus:ring-1 focus:ring-[#4a3b69] resize-y font-mono leading-relaxed" rows="8"></textarea>
                  <div id="feedback-nota-parte-1"></div>
                </div>
              </div>
            \` : p.livroEstudo ? \`
              <!-- PAINEL EXCLUSIVO DO ESTUDO BÍBLICO DE CONGREGAÇÃO (LIVRO CORAGEM) -->
              <div class="bg-[#fdfafb] rounded-xl border border-[#e8d5d8] p-3.5 sm:p-5 space-y-4 mt-3 shadow-3xs">
                
                <!-- Cabeçalho do Livro de Estudo -->
                <div class="border-b border-[#e8d5d8] pb-3">
                  <div class="flex items-center gap-2 mb-1">
                    <span class="text-xs px-2.5 py-0.5 rounded-full font-bold bg-[#9e2a2b] text-white uppercase tracking-wider">
                      📖 Estudo de Livro da Semana
                    </span>
                    <span class="text-xs font-semibold text-[#9e2a2b]">
                      Livro Coragem (wcg) • Cap. \${p.livroEstudo.capitulo}
                    </span>
                  </div>
                  <h4 class="text-sm sm:text-base font-bold text-[#212529]">
                    <span class="text-[#9e2a2b]">\${p.livroEstudo.personagem}:</span> "\${p.livroEstudo.titulo}"
                  </h4>

                  <!-- Textos Bíblicos da Leitura do Relato -->
                  \${p.livroEstudo.leituraBiblia && p.livroEstudo.leituraBiblia.length > 0 ? \`
                    <div class="flex items-center gap-1.5 flex-wrap mt-2">
                      <span class="text-[10px] font-bold text-[#6c757d] uppercase tracking-wider">Textos do relato:</span>
                      \${p.livroEstudo.leituraBiblia.map(ref => \`
                        <span class="px-2 py-0.5 rounded-md bg-white border border-[#dee2e6] text-[#9e2a2b] text-[11px] font-semibold shadow-3xs">
                          📖 \${ref}
                        </span>
                      \`).join('')}
                    </div>
                  \` : ''}
                </div>

                <!-- Acordeão / Leitor do Relato do Livro -->
                <div class="rounded-xl border border-[#dee2e6] bg-white overflow-hidden shadow-3xs">
                  <button onclick="toggleRelatoLivro('\${p.id}')" class="w-full px-4 py-2.5 bg-[#f8f9fa] hover:bg-[#f1f3f5] transition flex items-center justify-between text-left">
                    <div class="flex items-center gap-2">
                      <span class="text-sm">📜</span>
                      <span class="text-xs font-bold text-[#212529]">Ler a matéria do Livro (Capítulo \${p.livroEstudo.capitulo})</span>
                    </div>
                    <span id="seta-relato-\${p.id}" class="text-xs text-[#9e2a2b] font-bold">Ver texto ▼</span>
                  </button>
                  <div id="corpo-relato-\${p.id}" class="hidden p-4 sm:p-5 space-y-3 text-xs sm:text-sm text-[#343a40] leading-relaxed border-t border-[#dee2e6] bg-[#fafafa]">
                    \${p.livroEstudo.paragrafos.map((par, pNum) => \`
                      <p class="leading-relaxed"><span class="text-[10px] font-bold text-[#9e2a2b] mr-1">[§\${pNum + 1}]</span>\${par}</p>
                    \`).join('')}
                  </div>
                </div>

                <!-- Lista de Perguntas do Estudo com IA -->
                <div class="space-y-3 pt-1">
                  <span class="text-xs font-bold text-[#9e2a2b] uppercase tracking-wider block flex items-center gap-1">
                    <span>✦</span> Perguntas para Consideração (com Assistente Gemini):
                  </span>

                  \${p.livroEstudo.perguntas.map((qObj, qIdx) => {
                    const qTexto = typeof qObj === 'string' ? qObj : qObj.pergunta;
                    const qSecao = typeof qObj === 'string' ? 'Consideração' : (qObj.secao || 'Consideração');
                    const textoHistoria = (p.livroEstudo.paragrafos || []).slice(0, 6).join(' ').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ');
                    const contextoMateria = 'LIVRO: ' + p.livroEstudo.publicacao + ' - Cap. ' + p.livroEstudo.capitulo + ' (' + p.livroEstudo.personagem + ': ' + p.livroEstudo.titulo + ') | HISTÓRIA: ' + textoHistoria;

                    return \`
                      <div class="border-l-3 border-[#9e2a2b] bg-white p-3.5 rounded-r-xl space-y-2 border border-[#e9ecef] shadow-3xs">
                        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                          <div>
                            <span class="text-[10px] font-bold text-[#9e2a2b] uppercase tracking-wider block">
                              \${qSecao}
                            </span>
                            <p class="text-xs sm:text-sm font-semibold text-[#212529] mt-0.5">\${qTexto}</p>
                          </div>
                          <button onclick="responderComIA('\${qTexto.replace(/'/g, "\\\\'")}', '\${contextoMateria.replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'nota-livro-\${p.id}-\${qIdx}', this, 'livro')" class="px-2.5 py-1 rounded-md text-xs font-bold bg-[#9e2a2b] text-white hover:bg-[#802223] transition flex items-center gap-1 shrink-0 self-start sm:self-auto shadow-2xs">
                            <span class="text-amber-300">✦</span> Comentar com IA
                          </button>
                        </div>

                        <!-- Botões de Apoio Rápido do Estudo de Livro -->
                        <div class="flex items-center gap-1.5 flex-wrap text-xs pt-0.5">
                          <button onclick="aprofundarParagrafo('\${qTexto.replace(/'/g, "\\\\'")}', '\${contextoMateria.replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'aplicacao', 'nota-livro-\${p.id}-\${qIdx}', this)" class="px-2 py-0.5 rounded-full bg-white border border-[#dee2e6] hover:border-[#9e2a2b] text-[#495057] hover:text-[#9e2a2b] transition text-[10px] font-medium shadow-3xs" title="Como aplicar este ponto na nossa vida pessoal">
                            🌱 Aplicação prática
                          </button>
                          <button onclick="aprofundarParagrafo('\${qTexto.replace(/'/g, "\\\\'")}', '\${contextoMateria.replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'simples', 'nota-livro-\${p.id}-\${qIdx}', this)" class="px-2 py-0.5 rounded-full bg-white border border-[#dee2e6] hover:border-[#9e2a2b] text-[#495057] hover:text-[#9e2a2b] transition text-[10px] font-medium shadow-3xs" title="Resposta direta em 30 segundos">
                            ⚡ Resposta simples (30s)
                          </button>
                          <button onclick="aprofundarParagrafo('\\\${qTexto.replace(/'/g, \\\"\\\\\\\\'\\\")}', '\\\${contextoMateria.replace(/'/g, \\\"\\\\\\\\'\\\").replace(/\\\"/g, '&quot;').replace(/\\\\n/g, ' ')}', 'libras', 'nota-livro-\\\${p.id}-\\\${qIdx}', this)" class="px-2 py-0.5 rounded-full bg-white border border-[#dee2e6] hover:border-emerald-600 text-[#495057] hover:text-emerald-700 transition text-[10px] font-medium shadow-3xs" title="Orientar resposta em Libras com Glosas">
                            🤟 Libras (Glosas)
                          </button>
                          <button onclick="toggleDuvidaInline('livro-\${p.id}-\${qIdx}')" class="px-2 py-0.5 rounded-full bg-white border border-[#dee2e6] hover:border-[#9e2a2b] text-[#495057] hover:text-[#9e2a2b] transition text-[10px] font-medium shadow-3xs" title="Fazer uma pergunta específica ao Gemini sobre este ponto">
                            💬 Perguntar ao Gemini
                          </button>
                        </div>

                        <div id="box-duvida-livro-\${p.id}-\${qIdx}" class="hidden pt-1">
                          <div class="flex items-center gap-2 bg-[#f8f9fa] rounded-lg border border-[#dee2e6] p-1.5 focus-within:ring-2 focus-within:ring-[#9e2a2b]">
                            <input id="input-duvida-livro-\${p.id}-\${qIdx}" type="text" placeholder="Pergunte ao Gemini algo sobre esta pergunta..." onkeydown="if(event.key==='Enter') enviarDuvidaInline('livro-\${p.id}-\${qIdx}', '\${contextoMateria.replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'nota-livro-\${p.id}-\${qIdx}', this)" class="w-full text-xs px-2 bg-transparent focus:outline-none text-[#212529]">
                            <button onclick="enviarDuvidaInline('livro-\${p.id}-\${qIdx}', '\${contextoMateria.replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'nota-livro-\${p.id}-\${qIdx}', this)" class="px-2.5 py-1 rounded-md bg-[#9e2a2b] text-white text-xs font-bold hover:bg-[#802223] shrink-0">
                              ➤
                            </button>
                          </div>
                        </div>

                        <!-- Campo Minhas Anotações -->
                        <div class="flex items-center justify-between mb-1 text-[11px] text-[#6c757d]">
                          <span class="font-bold">📝 Meu Comentário:</span>
                          <button type="button" onclick="copiarTexto('nota-livro-\${p.id}-\${qIdx}', this)" class="px-2 py-0.5 rounded bg-rose-50/70 hover:bg-rose-100 text-[#9e2a2b] border border-rose-200 text-[11px] font-semibold transition flex items-center gap-1 shadow-3xs cursor-pointer" title="Selecionar e copiar resposta">
                            📋 Copiar
                          </button>
                        </div>
                        <textarea id="nota-livro-\${p.id}-\${qIdx}" placeholder="Meu comentário para este ponto do livro Coragem..." oninput="autoSalvarNotaLocal(this.id)" class="w-full text-xs p-2 rounded-lg border border-[#dee2e6] bg-white focus:outline-none focus:ring-1 focus:ring-[#9e2a2b] resize-y" rows="2"></textarea>
                        <div id="feedback-nota-livro-\${p.id}-\${qIdx}"></div>
                      </div>
                    \`;
                  }).join('')}
                </div>
              </div>
            \` : p.perguntas && p.perguntas.length > 0 ? \`
              <div class="bg-[#f8f9fa] rounded-xl border border-[#dee2e6] p-3.5 sm:p-4 space-y-3 mt-3">
                <span class="text-xs font-bold text-[#6c757d] uppercase tracking-wider block">Perguntas da Consideração:</span>
                \${p.perguntas.map((q, idx) => {
                  const isJoiasGerais = q.toLowerCase().includes('joias espirituais') && q.toLowerCase().includes('leitura');
                  if (isJoiasGerais) {
                    return \`
                      <div class="border-l-3 border-[#c57e00] bg-amber-50/40 p-3.5 rounded-r-xl space-y-2.5 border border-[#e9ecef] shadow-3xs">
                        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                          <div>
                            <span class="text-[10px] font-bold text-[#c57e00] uppercase tracking-wider flex items-center gap-1">
                              <span>💎</span> Leitura Bíblica da Semana: \${dados.tema}
                            </span>
                            <p class="text-xs sm:text-sm font-bold text-[#212529] mt-0.5">\${q}</p>
                          </div>
                          <button onclick="prepararJoiasSemana('\${dados.tema.replace(/'/g, "\\\\'")}', 'nota-pergunta-\${p.id}-\${idx}', this)" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#c57e00] hover:bg-[#a06600] text-white transition flex items-center gap-1.5 shrink-0 self-start sm:self-auto shadow-2xs">
                            <span>💎</span> Joias para Relação com Jeová
                          </button>
                        </div>

                        <!-- Opções de Meditação na Leitura Semanal -->
                        <div class="flex items-center gap-1.5 flex-wrap text-xs">
                          <span class="text-[10px] font-bold text-[#6c757d] uppercase tracking-wider">Meditar sobre:</span>
                          <button onclick="prepararSecaoJoias('personalidade', '\${dados.tema.replace(/'/g, "\\\\'")}', 'nota-pergunta-\${p.id}-\${idx}', this)" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-[#c57e00] text-[#495057] hover:text-[#c57e00] transition text-[11px] font-medium shadow-3xs" title="O que os textos revelam sobre a personalidade e o amor de Jeová">
                            ❤️ Personalidade de Jeová
                          </button>
                          <button onclick="prepararSecaoJoias('confianca', '\${dados.tema.replace(/'/g, "\\\\'")}', 'nota-pergunta-\${p.id}-\${idx}', this)" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-[#c57e00] text-[#495057] hover:text-[#c57e00] transition text-[11px] font-medium shadow-3xs" title="Como esses capítulos fortalecem nossa confiança e oração">
                            🛡️ Confiança & Oração
                          </button>
                          <button onclick="prepararSecaoJoias('aplicacao', '\${dados.tema.replace(/'/g, "\\\\'")}', 'nota-pergunta-\${p.id}-\${idx}', this)" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-[#c57e00] text-[#495057] hover:text-[#c57e00] transition text-[11px] font-medium shadow-3xs" title="Como aplicar os versículos para melhorar nossa amizade com Jeová">
                            🌱 Amizade com Deus
                          </button>
                          <button onclick="gerarOrientacaoLibras(this, 'Identifique uma joia espiritual da leitura bíblica desta semana (\\\${dados.tema}) para fortalecer a amizade com Jeová e formule em Libras com Glosas e expressão facial.', 'nota-pergunta-\\\${p.id}-\\\${idx}')" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-emerald-600 text-[#495057] hover:text-emerald-700 transition text-[11px] font-medium shadow-3xs" title="Joia em Libras com Glosas">
                            🤟 Libras (Glosas)
                          </button>
                          <button onclick="toggleDuvidaInline('pergunta-\${p.id}-\${idx}')" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-[#c57e00] text-[#495057] hover:text-[#c57e00] transition text-[11px] font-medium shadow-3xs" title="Pesquisar um versículo específico destes capítulos">
                            💬 Outro versículo da semana
                          </button>
                        </div>

                        <div id="box-duvida-pergunta-\${p.id}-\${idx}" class="hidden pt-1">
                          <div class="flex items-center gap-2 bg-white rounded-lg border border-[#dee2e6] p-1.5 focus-within:ring-2 focus-within:ring-[#c57e00]">
                            <input id="input-duvida-pergunta-\${p.id}-\${idx}" type="text" placeholder="Qual versículo de \${dados.tema} você gostaria de meditar?" onkeydown="if(event.key==='Enter') enviarDuvidaInline('pergunta-\${p.id}-\${idx}', 'Leitura semanal: \${dados.tema}', 'nota-pergunta-\${p.id}-\${idx}', this)" class="w-full text-xs px-2 bg-transparent focus:outline-none text-[#212529]">
                            <button onclick="enviarDuvidaInline('pergunta-\${p.id}-\${idx}', 'Leitura semanal: \${dados.tema}', 'nota-pergunta-\${p.id}-\${idx}', this)" class="px-2.5 py-1 rounded-md bg-[#c57e00] text-white text-xs font-bold hover:bg-[#a06600] shrink-0">
                              ➤
                            </button>
                          </div>
                        </div>

                        <div class="flex items-center justify-between mb-1 text-[11px] text-[#6c757d]">
                          <span class="font-bold">💎 Joia para Relação com Jeová:</span>
                          <button type="button" onclick="copiarTexto('nota-pergunta-\${p.id}-\${idx}', this)" class="px-2 py-0.5 rounded bg-amber-50/70 hover:bg-amber-100 text-[#c57e00] border border-amber-200 text-[11px] font-semibold transition flex items-center gap-1 shadow-3xs cursor-pointer" title="Selecionar e copiar resposta">
                            📋 Copiar
                          </button>
                        </div>
                        <textarea id="nota-pergunta-\${p.id}-\${idx}" placeholder="Toque em '💎 Joias para Relação com Jeová' para identificar as meditações de \${dados.tema}..." oninput="autoSalvarNotaLocal(this.id)" class="w-full text-xs p-2.5 rounded-lg border border-[#dee2e6] bg-white focus:outline-none focus:ring-1 focus:ring-[#c57e00] resize-y leading-relaxed" rows="4"></textarea>
                        <div id="feedback-nota-pergunta-\${p.id}-\${idx}"></div>
                      </div>
                    \`;
                  }
                  return \`
                    <div class="border-l-3 border-[#4a3b69] pl-3 py-1 space-y-2">
                      <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                        <p class="text-xs sm:text-sm font-semibold text-[#212529]">\${q}</p>
                        <button onclick="responderComIA('\${q.replace(/'/g, "\\\\'")}', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'nota-pergunta-\${p.id}-\${idx}', this)" class="px-2.5 py-1 rounded-md text-xs font-bold bg-[#4a3b69] text-white hover:bg-[#3b2e55] transition flex items-center gap-1 shrink-0 self-start sm:self-auto shadow-2xs">
                          <span class="text-amber-300">✦</span> Comentar com IA
                        </button>
                      </div>
                      <div class="flex items-center gap-1.5 flex-wrap text-xs">
                        <button onclick="aprofundarParagrafo('\${q.replace(/'/g, "\\\\'")}', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'aplicacao', 'nota-pergunta-\${p.id}-\${idx}', this)" class="px-2 py-0.5 rounded-full bg-white border border-[#dee2e6] hover:border-[#4a3b69] text-[#495057] hover:text-[#4a3b69] transition text-[10px] font-medium shadow-3xs">
                          🌱 Aplicação
                        </button>
                        <button onclick="aprofundarParagrafo('\${q.replace(/'/g, "\\\\'")}', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'simples', 'nota-pergunta-\${p.id}-\${idx}', this)" class="px-2 py-0.5 rounded-full bg-white border border-[#dee2e6] hover:border-[#4a3b69] text-[#495057] hover:text-[#4a3b69] transition text-[10px] font-medium shadow-3xs">
                          ⚡ Simples (30s)
                        </button>
                        <button onclick="aprofundarParagrafo('\\\${q.replace(/'/g, \\\"\\\\\\\\'\\\")}', '\\\${(p.texto || '').replace(/'/g, \\\"\\\\\\\\'\\\").replace(/\\\"/g, '&quot;').replace(/\\\\n/g, ' ')}', 'libras', 'nota-pergunta-\\\${p.id}-\\\${idx}', this)" class="px-2 py-0.5 rounded-full bg-white border border-[#dee2e6] hover:border-emerald-600 text-[#495057] hover:text-emerald-700 transition text-[10px] font-medium shadow-3xs" title="Orientar resposta em Libras com Glosas">
                          🤟 Libras (Glosas)
                        </button>
                      </div>
                      <div class="flex items-center justify-between mb-1 text-[11px] text-[#6c757d]">
                        <span class="font-bold">📝 Meu Comentário:</span>
                        <button type="button" onclick="copiarTexto('nota-pergunta-\${p.id}-\${idx}', this)" class="px-2 py-0.5 rounded bg-purple-50/70 hover:bg-purple-100 text-[#4a3b69] border border-purple-200 text-[11px] font-semibold transition flex items-center gap-1 shadow-3xs cursor-pointer" title="Selecionar e copiar resposta">
                          📋 Copiar
                        </button>
                      </div>
                      <textarea id="nota-pergunta-\${p.id}-\${idx}" placeholder="Meu comentário para esta pergunta..." oninput="autoSalvarNotaLocal(this.id)" class="w-full text-xs p-2 rounded-lg border border-[#dee2e6] bg-white focus:outline-none focus:ring-1 focus:ring-[#4a3b69] resize-y" rows="1"></textarea>
                      <div id="feedback-nota-pergunta-\${p.id}-\${idx}"></div>
                    </div>
                  \`;
                }).join('')}
              </div>
            \` : \`
              <div class="bg-[#f8f9fa] rounded-xl border border-[#dee2e6] p-3.5 sm:p-4 space-y-3 mt-3">
                <div class="flex items-center gap-2 flex-wrap">
                  <button onclick="responderComIA('Como estruturar a \${p.titulo.replace(/'/g, "\\\\'")} de forma clara e objetiva para a congregação?', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'nota-parte-\${p.id}', this)" class="px-3 py-1.5 rounded-lg text-xs font-bold text-[#4a3b69] bg-white border border-[#dee2e6] hover:bg-[#e9ecef] transition flex items-center gap-1.5 shadow-2xs">
                    <span class="text-[#4a3b69]">✦</span> Preparar com Gemini
                  </button>
                  <button onclick="aprofundarParagrafo('Ideias práticas para \${p.titulo.replace(/'/g, "\\\\'")}', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'aplicacao', 'nota-parte-\${p.id}', this)" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-[#4a3b69] text-[#495057] hover:text-[#4a3b69] transition text-[11px] font-medium shadow-3xs">
                    🌱 Dicas práticas
                  </button>
                  <button onclick="aprofundarParagrafo('Como apresentar os pontos principais de \\\${p.titulo.replace(/'/g, \\\"\\\\\\\\'\\\")} em Libras com Glosas?', '\\\${(p.texto || '').replace(/'/g, \\\"\\\\\\\\'\\\").replace(/\\\"/g, '&quot;').replace(/\\\\n/g, ' ')}', 'libras', 'nota-parte-\\\${p.id}', this)" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-emerald-600 text-[#495057] hover:text-emerald-700 transition text-[11px] font-medium shadow-3xs" title="Orientar em Libras com Glosas">
                    🤟 Libras (Glosas)
                  </button>
                  <button onclick="toggleDuvidaInline('parte-\${p.id}')" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-[#4a3b69] text-[#495057] hover:text-[#4a3b69] transition text-[11px] font-medium shadow-3xs">
                    💬 Perguntar ao Gemini
                  </button>
                </div>

                <div id="box-duvida-parte-\${p.id}" class="hidden pt-1">
                  <div class="flex items-center gap-2 bg-white rounded-lg border border-[#dee2e6] p-1.5 focus-within:ring-2 focus-within:ring-[#4a3b69]">
                    <input id="input-duvida-parte-\${p.id}" type="text" placeholder="Dúvida ou sugestão para esta parte..." onkeydown="if(event.key==='Enter') enviarDuvidaInline('parte-\${p.id}', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'nota-parte-\${p.id}', this)" class="w-full text-xs px-2 bg-transparent focus:outline-none text-[#212529]">
                    <button onclick="enviarDuvidaInline('parte-\${p.id}', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'nota-parte-\${p.id}', this)" class="px-2.5 py-1 rounded-md bg-[#4a3b69] text-white text-xs font-bold hover:bg-[#3b2e55] shrink-0">
                      ➤
                    </button>
                  </div>
                </div>

                <div class="pt-2 border-t border-[#dee2e6]">
                  <div class="flex items-center justify-between mb-1 text-[11px] text-[#6c757d]">
                    <span class="font-bold">📝 Minhas Anotações & Esboço:</span>
                    <button type="button" onclick="copiarTexto('nota-parte-\${p.id}', this)" class="px-2 py-0.5 rounded bg-purple-50/70 hover:bg-purple-100 text-[#4a3b69] border border-purple-200 text-[11px] font-semibold transition flex items-center gap-1 shadow-3xs cursor-pointer" title="Selecionar e copiar resposta">
                      📋 Copiar
                    </button>
                  </div>
                  <textarea id="nota-parte-\${p.id}" placeholder="Minhas anotações para esta parte..." oninput="autoSalvarNotaLocal(this.id)" class="w-full text-xs p-2.5 rounded-lg border border-[#dee2e6] bg-white focus:outline-none focus:ring-1 focus:ring-[#4a3b69] resize-y" rows="2"></textarea>
                  <div id="feedback-nota-parte-\${p.id}"></div>
                </div>
              </div>
            \`}
          </div>
        \`;
      });

      // Conclusão com Cântico Final
      html += \`
        <div id="conclusao-reuniao" class="cantico-card rounded-xl p-4 shadow-2xs mt-6 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <span class="text-xl">🎵</span>
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-[#4a3b69]">Conclusão da Reunião</h4>
              <p class="text-xs font-semibold text-[#212529] mt-0.5">\${dados.conclusao?.cantico || "Comentários finais (3 min) | Cântico e oração"}</p>
            </div>
          </div>
          <span class="text-xs font-bold text-[#6c757d] bg-white px-2.5 py-1 rounded-md border border-[#dee2e6]">3 min</span>
        </div>
      \`;

      leitor.innerHTML = html;
      const itensSalto = [
        { label: "🎵 Abertura & Cântico", id: "abertura-reuniao" },
        ...dados.partes.map(p => ({
          label: p.id + '. ' + p.titulo.split('(')[0].replace(/^\d+\.\s*/, '').trim(),
          id: 'parte-' + p.id
        })),
        { label: "🎵 Conclusão da Reunião", id: "conclusao-reuniao" }
      ];
      popularSaltoRapido(itensSalto);
      atualizarChips(["Resumo da Reunião", "Joias Espirituais", "Dica de Preparação", "Aplicação Ministerial"]);
    }

    // ==========================================
    // RENDERIZADOR 2: ESTUDO DE A SENTINELA
    // ==========================================
    function renderizarSentinela() {
      const dados = bancoSemanasJW[semanaAtiva]?.fimSemana;
      if (!dados) return;

      document.getElementById('badge-tipo-pub').innerText = "A Sentinela (Edição de Estudo)";
      document.getElementById('titulo-materia').innerText = dados.titulo;
      document.getElementById('subtitulo-materia').innerText = dados.tema;

      const leitor = document.getElementById('conteudo-leitor');
      let html = '';

      // Banner Cântico Inicial
      if (dados.canticoInicial) {
        html += \`
          <div class="cantico-card rounded-xl p-4 shadow-2xs mb-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <span class="text-xl">🎵</span>
              <div>
                <h4 class="text-xs font-bold uppercase tracking-wider text-[#4a3b69]">Abertura do Estudo</h4>
                <p class="text-xs font-semibold text-[#212529] mt-0.5">\${dados.canticoInicial}</p>
              </div>
            </div>
          </div>
        \`;
      }

      // Banner Objetivo
      if (dados.objetivo) {
        html += \`
          <div class="bg-amber-50/80 border-l-4 border-amber-500 p-4 rounded-r-xl mb-6 shadow-2xs">
            <h4 class="text-xs font-bold uppercase tracking-wider text-amber-900">OBJETIVO DO ESTUDO</h4>
            <p class="text-xs text-amber-950 mt-1 leading-relaxed">\${dados.objetivo}</p>
          </div>
        \`;
      }

      // Parágrafos Oficiais
      dados.paragrafos.forEach(p => {
        html += \`
          <div id="paragrafo-\${p.num}" class="bg-white rounded-xl border border-[#e9ecef] p-4 sm:p-5 shadow-2xs mb-4">
            <div class="flex items-center gap-2 mb-2">
              <span class="w-6 h-6 rounded-full bg-[#4a3b69] text-white flex items-center justify-center font-bold text-xs shrink-0">
                \${p.num}
              </span>
              <span class="text-xs font-semibold text-[#6c757d]">Parágrafo \${p.num}</span>
            </div>

            <p class="text-sm leading-relaxed text-[#212529] mb-4 font-normal">
              \${p.texto}
            </p>

            \${p.imagem ? \`
              <div class="my-3 rounded-xl overflow-hidden border border-[#dee2e6] bg-[#f8f9fa] shadow-2xs">
                <img src="\${p.imagem.src}" alt="\${(p.imagem.caption || '').replace(/"/g, '&quot;')}" loading="lazy" class="w-full object-cover max-h-96 hover:opacity-95 transition cursor-pointer" onclick="abrirImagemModal('\${p.imagem.src}', '\${(p.imagem.caption || '').replace(/'/g, "\\\\'")}')">
                \${p.imagem.caption ? \`<p class="p-2.5 text-xs text-[#6c757d] italic leading-normal border-t border-[#dee2e6] bg-white">\${p.imagem.caption}</p>\` : ''}
              </div>
            \` : ''}

            <!-- PAINEL DE ESTUDO INTEGRADO AO PARÁGRAFO -->
            <div class="bg-[#f8f9fa] rounded-xl border border-[#dee2e6] p-3.5 sm:p-4 space-y-3 mt-2">
              
              <!-- Pergunta e Botão Principal de Comentário -->
              <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                <p class="text-xs sm:text-sm font-bold text-[#212529] leading-snug">
                  \${p.pergunta}
                </p>
                <button onclick="responderComIA('\${p.pergunta.replace(/'/g, "\\\\'")}', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'nota-sentinela-\${p.num}', this)" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#4a3b69] text-white hover:bg-[#3b2e55] transition flex items-center gap-1.5 shrink-0 shadow-2xs self-start sm:self-auto">
                  <span class="text-amber-300">✦</span> Comentar com IA
                </button>
              </div>

              <!-- Ferramentas Rápidas do Copilot no Parágrafo -->
              <div class="flex items-center gap-1.5 flex-wrap pt-0.5 text-xs">
                <span class="text-[10px] font-bold text-[#6c757d] uppercase tracking-wider">Apoio:</span>
                <button onclick="aprofundarParagrafo('\${p.pergunta.replace(/'/g, "\\\\'")}', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'aplicacao', 'nota-sentinela-\${p.num}', this)" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-[#4a3b69] text-[#495057] hover:text-[#4a3b69] transition text-[11px] font-medium shadow-3xs" title="Como aplicar este ponto no dia a dia">
                  🌱 Aplicação
                </button>
                <button onclick="aprofundarParagrafo('\${p.pergunta.replace(/'/g, "\\\\'")}', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'simples', 'nota-sentinela-\${p.num}', this)" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-[#4a3b69] text-[#495057] hover:text-[#4a3b69] transition text-[11px] font-medium shadow-3xs" title="Resposta direta em até 30 segundos">
                  ⚡ Simples (30s)
                </button>
                <button onclick="aprofundarParagrafo('\${p.pergunta.replace(/'/g, "\\\\'")}', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'libras', 'nota-sentinela-\${p.num}', this)" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-emerald-600 text-[#495057] hover:text-emerald-700 transition text-[11px] font-medium shadow-3xs" title="Orientar resposta na gramática de Libras (Glosas)">
                  🤟 Libras
                </button>
                <button onclick="toggleDuvidaInline('sentinela-\${p.num}')" class="px-2.5 py-1 rounded-full bg-white border border-[#dee2e6] hover:border-[#4a3b69] text-[#495057] hover:text-[#4a3b69] transition text-[11px] font-medium shadow-3xs" title="Fazer uma pergunta personalizada ao Gemini sobre este parágrafo">
                  💬 Perguntar
                </button>
              </div>

              <!-- Caixa de Pergunta Personalizada ao Gemini (Oculta até clicar em 'Perguntar') -->
              <div id="box-duvida-sentinela-\${p.num}" class="hidden pt-1">
                <div class="flex items-center gap-2 bg-white rounded-lg border border-[#dee2e6] p-1.5 focus-within:ring-2 focus-within:ring-[#4a3b69]">
                  <input id="input-duvida-sentinela-\${p.num}" type="text" placeholder="Escreva sua dúvida sobre este parágrafo..." onkeydown="if(event.key==='Enter') enviarDuvidaInline('sentinela-\${p.num}', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'nota-sentinela-\${p.num}', this)" class="w-full text-xs px-2 bg-transparent focus:outline-none text-[#212529]">
                  <button onclick="enviarDuvidaInline('sentinela-\${p.num}', '\${(p.texto || '').replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ')}', 'nota-sentinela-\${p.num}', this)" class="px-2.5 py-1 rounded-md bg-[#4a3b69] text-white text-xs font-bold hover:bg-[#3b2e55] shrink-0">
                    ➤
                  </button>
                </div>
              </div>

              <!-- Minhas Anotações & Resposta Direta -->
              <div class="pt-2 border-t border-[#dee2e6]">
                <div class="flex items-center justify-between mb-1 text-[11px] text-[#6c757d]">
                  <span class="font-bold">📝 Minhas Anotações & Resposta:</span>
                  <button type="button" onclick="copiarTexto('nota-sentinela-\${p.num}', this)" class="px-2 py-0.5 rounded bg-purple-50/70 hover:bg-purple-100 text-[#4a3b69] border border-purple-200 text-[11px] font-semibold transition flex items-center gap-1 shadow-3xs cursor-pointer" title="Selecionar e copiar resposta">
                    📋 Copiar
                  </button>
                </div>
                <textarea id="nota-sentinela-\${p.num}" placeholder="Toque em '✦ Comentar com IA' ou anote aqui seu comentário..." oninput="autoSalvarNotaLocal(this.id)" class="w-full text-xs p-2.5 rounded-lg border border-[#dee2e6] bg-white focus:outline-none focus:ring-1 focus:ring-[#4a3b69] resize-y leading-relaxed" rows="2"></textarea>
                <div id="feedback-nota-sentinela-\${p.num}"></div>
              </div>
            </div>
          </div>
        \`;
      });

      // Bloco de Perguntas de Recapitulação (Final do Estudo de A Sentinela)
      const revisaoObj = dados.revisao || (dados.perguntasRevisao ? { titulo: "Como você responderia?", perguntas: dados.perguntasRevisao } : null);
      if (revisaoObj && revisaoObj.perguntas && revisaoObj.perguntas.length > 0) {
        const titBox = revisaoObj.titulo || "Como você responderia?";
        html += \`
          <div id="revisao-sentinela" class="mt-8 mb-6 rounded-2xl border-2 border-purple-200 bg-linear-to-b from-purple-50/70 via-purple-50/30 to-white p-5 sm:p-6 shadow-sm">
            <div class="flex items-center gap-3 mb-4 border-b border-purple-100 pb-3">
              <span class="w-9 h-9 rounded-xl bg-[#4a3b69] text-white flex items-center justify-center font-bold text-base shadow-2xs">
                📋
              </span>
              <div>
                <span class="text-[10px] font-bold uppercase tracking-wider text-[#4a3b69] bg-purple-100/90 px-2 py-0.5 rounded-md">
                  Recapitulação Final
                </span>
                <h3 class="text-sm sm:text-base font-bold text-[#212529] mt-0.5">
                  \${titBox}
                </h3>
              </div>
            </div>

            <p class="text-xs text-[#6c757d] mb-5 leading-relaxed">
              Responda às 3 perguntas finais para fixar os pontos principais do artigo e prepare seus comentários com o apoio da inteligência artificial.
            </p>

            <div class="space-y-4">
        \`;

        revisaoObj.perguntas.forEach((q, qIdx) => {
          const qNum = qIdx + 1;
          const targetId = \`nota-sentinela-revisao-\${qNum}\`;
          const qEscaped = q.replace(/'/g, "\\\\'");
          const contextoArtigo = \`Artigo de Estudo de A Sentinela: "\${dados.titulo}" | Tema: "\${dados.tema}". Objetivo: \${dados.objetivo || ''}\`.replace(/'/g, "\\\\'").replace(/"/g, '&quot;');

          html += \`
            <div class="bg-white rounded-xl border border-purple-100 p-4 shadow-2xs space-y-3">
              <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                <div class="flex items-start gap-2.5">
                  <span class="w-6 h-6 rounded-full bg-[#4a3b69] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    \${qNum}
                  </span>
                  <p class="text-xs sm:text-sm font-bold text-[#212529] leading-snug">
                    \${q}
                  </p>
                </div>
                <button onclick="responderComIA('\${qEscaped}', '\${contextoArtigo}', '\${targetId}', this, 'revisao')" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#4a3b69] text-white hover:bg-[#3b2e55] transition flex items-center gap-1.5 shrink-0 shadow-2xs self-start sm:self-auto">
                  <span class="text-amber-300">✦</span> Comentar com IA
                </button>
              </div>

              <!-- Ferramentas Rápidas -->
              <div class="flex items-center gap-1.5 flex-wrap pt-0.5 text-xs">
                <span class="text-[10px] font-bold text-[#6c757d] uppercase tracking-wider">Apoio:</span>
                <button onclick="aprofundarParagrafo('\${qEscaped}', '\${contextoArtigo}', 'aplicacao', '\${targetId}', this)" class="px-2.5 py-1 rounded-full bg-[#f8f9fa] border border-[#dee2e6] hover:border-[#4a3b69] text-[#495057] hover:text-[#4a3b69] transition text-[11px] font-medium shadow-3xs" title="Aplicação prática para a vida diária">
                  🌱 Aplicação
                </button>
                <button onclick="aprofundarParagrafo('\${qEscaped}', '\${contextoArtigo}', 'simples', '\${targetId}', this)" class="px-2.5 py-1 rounded-full bg-[#f8f9fa] border border-[#dee2e6] hover:border-[#4a3b69] text-[#495057] hover:text-[#4a3b69] transition text-[11px] font-medium shadow-3xs" title="Resposta direta em até 30 segundos">
                  ⚡ Simples (30s)
                </button>
                <button onclick="aprofundarParagrafo('\${qEscaped}', '\${contextoArtigo}', 'libras', '\${targetId}', this)" class="px-2.5 py-1 rounded-full bg-[#f8f9fa] border border-[#dee2e6] hover:border-emerald-600 text-[#495057] hover:text-emerald-700 transition text-[11px] font-medium shadow-3xs" title="Orientar resposta de recapitulação em Libras">
                  🤟 Libras
                </button>
                <button onclick="toggleDuvidaInline('sentinela-revisao-\${qNum}')" class="px-2.5 py-1 rounded-full bg-[#f8f9fa] border border-[#dee2e6] hover:border-[#4a3b69] text-[#495057] hover:text-[#4a3b69] transition text-[11px] font-medium shadow-3xs" title="Fazer uma pergunta personalizada sobre esta questão">
                  💬 Perguntar
                </button>
              </div>

              <!-- Caixa de Pergunta Personalizada -->
              <div id="box-duvida-sentinela-revisao-\${qNum}" class="hidden pt-1">
                <div class="flex items-center gap-2 bg-[#f8f9fa] rounded-lg border border-[#dee2e6] p-1.5 focus-within:ring-2 focus-within:ring-[#4a3b69]">
                  <input id="input-duvida-sentinela-revisao-\${qNum}" type="text" placeholder="Escreva sua dúvida sobre esta pergunta de revisão..." onkeydown="if(event.key==='Enter') enviarDuvidaInline('sentinela-revisao-\${qNum}', '\${contextoArtigo}', '\${targetId}', this)" class="w-full text-xs px-2 bg-transparent focus:outline-none text-[#212529]">
                  <button onclick="enviarDuvidaInline('sentinela-revisao-\${qNum}', '\${contextoArtigo}', '\${targetId}', this)" class="px-2.5 py-1 rounded-md bg-[#4a3b69] text-white text-xs font-bold hover:bg-[#3b2e55] shrink-0">
                    ➤
                  </button>
                </div>
              </div>

              <!-- Minhas Anotações & Resposta de Recapitulação -->
              <div class="pt-2 border-t border-[#f1f3f5]">
                <div class="flex items-center justify-between mb-1 text-[11px] text-[#6c757d]">
                  <span class="font-bold">📝 Minhas Anotações & Resposta de Recapitulação:</span>
                  <button type="button" onclick="copiarTexto('\${targetId}', this)" class="px-2 py-0.5 rounded bg-purple-50/70 hover:bg-purple-100 text-[#4a3b69] border border-purple-200 text-[11px] font-semibold transition flex items-center gap-1 shadow-3xs cursor-pointer" title="Selecionar e copiar resposta">
                    📋 Copiar
                  </button>
                </div>
                <textarea id="\${targetId}" placeholder="Toque em '✦ Comentar com IA' ou anote aqui sua resposta de recapitulação..." oninput="autoSalvarNotaLocal(this.id)" class="w-full text-xs p-2.5 rounded-lg border border-[#dee2e6] bg-[#fdfdfd] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#4a3b69] resize-y leading-relaxed" rows="2"></textarea>
                <div id="feedback-\${targetId}"></div>
              </div>
            </div>
          \`;
        });

        html += \`
            </div>
          </div>
        \`;
      }

      leitor.innerHTML = html;
      const itensSalto = [
        { label: "📖 Início do Artigo", id: "cabecalho-materia" },
        ...dados.paragrafos.map(p => ({
          label: '§ ' + p.num + ' - Parágrafo ' + p.num,
          id: 'paragrafo-' + p.num
        })),
        ...(revisaoObj && revisaoObj.perguntas ? [{ label: "📋 Perguntas de Recapitulação", id: "revisao-sentinela" }] : [])
      ];
      popularSaltoRapido(itensSalto);
      atualizarChips(["Comentário Parágrafo 1", "Comentário Parágrafo 2", "Aplicação Bíblica", "Ponto Principal"]);
    }

    // Funções do Assistente de Estudo Integrado aos Parágrafos
    let timerDebounceSalvar = null;
    function autoSalvarNotaLocal(id) {
      clearTimeout(timerDebounceSalvar);
      timerDebounceSalvar = setTimeout(() => {
        salvarTudo(true);
      }, 600);
    }

    function toggleDuvidaInline(id) {
      const box = document.getElementById('box-duvida-' + id);
      if (box) {
        box.classList.toggle('hidden');
        if (!box.classList.contains('hidden')) {
          const inp = document.getElementById('input-duvida-' + id);
          if (inp) inp.focus();
        }
      }
    }

    function toggleRelatoLivro(id) {
      const el = document.getElementById('corpo-relato-' + id);
      const seta = document.getElementById('seta-relato-' + id);
      if (!el) return;
      el.classList.toggle('hidden');
      if (seta) {
        seta.innerText = el.classList.contains('hidden') ? 'Ver texto ▼' : 'Recolher texto ▲';
      }
    }

    async function enviarDuvidaInline(id, textoMateria, targetTextareaId, btnOrInp) {
      const inp = document.getElementById('input-duvida-' + id);
      if (!inp) return;
      const pergunta = inp.value.trim();
      if (!pergunta) return;

      const btn = inp.nextElementSibling;
      let btnOrig = "";
      if (btn) {
        btnOrig = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '⏳';
      }

      const isCrianca = obterModoPerfil() === 'crianca';
      const promptDuvida = isCrianca 
        ? ('Dúvida de uma criança sobre este ponto: ' + pergunta + ' (Responda de forma bem simples e curta para uma criança entender e comentar)')
        : ('Dúvida sobre o parágrafo: ' + pergunta);

      await responderComIA(promptDuvida, textoMateria, targetTextareaId, btn, isCrianca ? 'crianca' : 'comentario');

      if (btn) {
        btn.disabled = false;
        btn.innerHTML = btnOrig;
      }
      inp.value = "";
    }

    async function aprofundarParagrafo(perguntaOriginal, textoMateria, tipoApoio, targetTextareaId, btnElement) {
      const isCrianca = obterModoPerfil() === 'crianca';
      const isLibras = obterModoLibras() || tipoApoio === 'libras';
      let promptApoio = "";
      if (isLibras) {
        const focoResumo = tipoApoio === 'aplicacao'
          ? 'focando na aplicação prática no dia a dia'
          : (tipoApoio === 'simples' ? 'de forma bem curta e direta' : 'resumindo o ponto principal');
        promptApoio = 'Resuma a resposta para a pergunta: "' + perguntaOriginal + '" (' + focoResumo + ') em LIBRAS no modo GLOSAS para comentário na reunião. Entregue: 1) GLOSAS em MAIÚSCULAS (ordem visual direta, sem artigos/preposições, curta para 20-30s); 2) MNM (expressão facial rápida); 3) Resumo de 1 frase em português.';
      } else if (isCrianca) {
        if (tipoApoio === 'aplicacao') {
          promptApoio = 'Como uma criança pode colocar este ponto em prática na escola, com os pais ou com os amigos? Dê uma resposta bem simples e carinhosa de apenas 1 ou 2 frases curtas.';
        } else if (tipoApoio === 'simples') {
          promptApoio = 'Responda à pergunta: "' + perguntaOriginal + '" de forma super simples, curta e fácil, em apenas 1 ou 2 frases para uma criança falar no microfone.';
        } else {
          promptApoio = perguntaOriginal;
        }
      } else {
        if (tipoApoio === 'aplicacao') {
          promptApoio = 'Com base nesta matéria, elabore um comentário prático e objetivo de 30 a 45 segundos sobre COMO APLICAR ESTE ENSINAMENTO NO DIA A DIA (família, trabalho ou congregação).';
        } else if (tipoApoio === 'simples') {
          promptApoio = 'Responda à pergunta: "' + perguntaOriginal + '" de forma muito simples, direta e calorosa, para um comentário de até 25 a 30 segundos.';
        } else {
          promptApoio = perguntaOriginal;
        }
      }

      const tipoChamada = isLibras ? 'libras' : (isCrianca ? 'crianca' : 'comentario');
      await responderComIA(promptApoio, textoMateria, targetTextareaId, btnElement, tipoChamada);
    }

    async function prepararDiscursoItem1(titulo, textoMateria, targetTextareaId, btnElement) {
      const prompt = 'Prepare um ESBOÇO COMPLETO DE DISCURSO DE 10 MINUTOS baseado no tema: "' + titulo + '".\\n\\n' +
        'Estrutura obrigatória:\\n' +
        '1. TEMA DO DISCURSO (em destaque no topo)\\n' +
        '2. INTRODUÇÃO (aprox. 1 a 2 min): Gancho cativante, declaração clara do tema e relevância para a congregação hoje.\\n' +
        '3. CORPO / DESENVOLVIMENTO (aprox. 6 a 7 min):\\n' +
        '   - Ponto Principal 1: Análise bíblica com os textos e ideias da matéria da apostila. [Indicar texto a ser lido com expressividade e aplicação].\\n' +
        '   - Ponto Principal 2: Lição prática para o dia a dia e serviço de campo. [Incluir uma ilustração simples e calorosa].\\n' +
        '4. CONCLUSÃO (aprox. 1 a 2 min): Recapitulação breve dos pontos vitais e apelo motivador encorajando a congregação a confiar em Jeová.\\n\\n' +
        'Formate em tópicos limpos, marcadores e tempos sugeridos. Entregue o esboço pronto para o orador usar no púlpito.';

      await responderComIA(prompt, textoMateria, targetTextareaId, btnElement, 'discurso');
    }

    async function prepararSecaoDiscurso(secao, titulo, textoMateria, targetTextareaId, btnElement) {
      let promptSecao = "";
      if (secao === 'introducao') {
        promptSecao = 'Para o discurso de 10 min com tema "' + titulo + '", formule 2 opções de INTRODUÇÃO CATIVANTE (1 a 2 min): uma usando uma pergunta reflexiva e outra usando um cenário da vida real, despertando o interesse da congregação.';
      } else if (secao === 'ilustracao') {
        promptSecao = 'Para o discurso de 10 min com tema "' + titulo + '", elabore 2 sugestões de ILUSTRAÇÕES PRÁTICAS e calorosas que tornem os pontos bíblicos fáceis de visualizar e lembrar.';
      } else if (secao === 'conclusao') {
        promptSecao = 'Para o discurso de 10 min com tema "' + titulo + '", formule uma CONCLUSÃO MOTIVADORA (1 a 2 min) com resumo dos pontos principais e um apelo cordial que incentive a congregação a confiar em Jeová.';
      }
      await responderComIA(promptSecao, textoMateria, targetTextareaId, btnElement, 'discurso');
    }

    async function prepararJoiasSemana(leituraSemanal, targetTextareaId, btnElement) {
      const prompt = 'Na leitura da Bíblia desta semana (' + leituraSemanal + '), identifique 3 a 4 joias espirituais e meditações práticas focadas especificamente em MELHORAR NOSSA RELAÇÃO COM JEOVÁ (sua personalidade, amor, justiça, misericórdia e como nos achegar a Ele). Para cada ponto, cite o versículo exato de ' + leituraSemanal + ', explique a meditação sobre Jeová e faça uma aplicação pessoal para nossa amizade com Ele.';
      await responderComIA(prompt, 'Leitura da Bíblia da semana: ' + leituraSemanal, targetTextareaId, btnElement, 'joias');
    }

    async function prepararSecaoJoias(foco, leituraSemanal, targetTextareaId, btnElement) {
      let promptSecao = '';
      if (foco === 'personalidade') {
        promptSecao = 'Na leitura de ' + leituraSemanal + ', que facetas da personalidade de Jeová (seus sentimentos, compaixão, paciência ou soberania) são reveladas? Destaque 2 pontos com versículos e como isso nos atrai mais a Ele.';
      } else if (foco === 'confianca') {
        promptSecao = 'Na leitura de ' + leituraSemanal + ', que lições encontramos sobre confiar em Jeová em tempos difíceis e recorrer a Ele em oração sincera? Cite versículos de ' + leituraSemanal + ' e aplicação prática.';
      } else if (foco === 'amizade') {
        promptSecao = 'Com base em ' + leituraSemanal + ', como podemos cultivar uma amizade pessoal mais profunda com Jeová no nosso dia a dia? Forneça 2 reflexões com versículos práticos.';
      } else if (foco === 'outro') {
        promptSecao = 'Identifique outro versículo marcante na leitura de ' + leituraSemanal + ' que toque o coração e mostre como Jeová cuida dos que o amam.';
      }
      await responderComIA(promptSecao, 'Leitura da Bíblia da semana: ' + leituraSemanal, targetTextareaId, btnElement, 'joias');
    }

    async function copiarTexto(id, btnElement = null) {
      const el = document.getElementById(id);
      if (!el || !el.value || !el.value.trim()) {
        const feedback = document.getElementById('feedback-' + id);
        if (feedback) {
          feedback.innerHTML = '<span class="text-amber-700 font-semibold text-xs flex items-center gap-1">⚠️ Nenhuma resposta no campo para copiar. Gere ou escreva seu comentário primeiro!</span>';
          setTimeout(() => { if (feedback) feedback.innerHTML = ''; }, 3000);
        } else {
          alert('Nenhuma resposta no campo para copiar. Gere ou escreva seu comentário primeiro!');
        }
        return;
      }

      const texto = el.value.trim();

      // 1. Foca e seleciona todo o texto visualmente
      try {
        el.focus();
        el.select();
        if (typeof el.setSelectionRange === 'function') {
          el.setSelectionRange(0, 99999);
        }
      } catch (e) {}

      // 2. Copia para a área de transferência usando API moderna com fallback
      let copiado = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(texto);
          copiado = true;
        } else {
          copiado = document.execCommand('copy');
        }
      } catch (err) {
        try {
          copiado = document.execCommand('copy');
        } catch (e) {
          copiado = false;
        }
      }

      // 3. Feedback visual no próprio botão clicado
      if (btnElement) {
        const originalHtml = btnElement.innerHTML;
        btnElement.innerHTML = '✅ Copiado!';
        btnElement.classList.add('bg-emerald-100', 'text-emerald-800', 'border-emerald-300');
        setTimeout(() => {
          btnElement.innerHTML = originalHtml;
          btnElement.classList.remove('bg-emerald-100', 'text-emerald-800', 'border-emerald-300');
        }, 2000);
      }

      // 4. Feedback no elemento de feedback abaixo do campo
      const feedback = document.getElementById('feedback-' + id);
      if (feedback) {
        feedback.innerHTML = '<span class="text-emerald-700 font-semibold text-xs flex items-center gap-1 mt-1"><span>📋</span> Resposta selecionada e copiada com sucesso!</span>';
        setTimeout(() => { if (feedback) feedback.innerHTML = ''; }, 3500);
      }
    }

    function toggleStudyPane() {}
    function toggleMenuMobile() {}
    function fecharPaineisMobile() {
      const backdrop = document.getElementById('drawer-backdrop');
      if (backdrop) backdrop.classList.add('hidden');
    }

    // CHAMADA HÍBRIDA AO GOOGLE GEMINI (Vercel API -> Direct Client -> Fallback)
    async function chamarGeminiIA({ question, prompt, context, tipo = "comentario" }) {
      const modoPerfil = obterModoPerfil();
      const modoLibras = obterModoLibras();
      const textoQ = (question || prompt || '').toLowerCase();
      const isCrianca = modoPerfil === 'crianca' || tipo === 'crianca';
      const isLibras = modoLibras || tipo === 'libras' || textoQ.includes('libras') || textoQ.includes('glosa');
      const isDiscurso = !isCrianca && !isLibras && (tipo === 'discurso' || textoQ.includes('discurso') || textoQ.includes('esboço'));
      const isJoias = !isCrianca && !isLibras && (tipo === 'joias' || textoQ.includes('joias espirituais') || textoQ.includes('relação com jeová'));
      const isLivro = !isCrianca && !isLibras && (tipo === 'livro' || textoQ.includes('estudo bíblico') || (context || '').toLowerCase().includes('livro:'));
      const isRevisao = !isCrianca && !isLibras && (tipo === 'revisao' || textoQ.includes('recapitulação') || textoQ.includes('revisão') || textoQ.includes('como responderia') || textoQ.includes('o que você aprendeu com'));
      const tipoEnvio = isLibras ? 'libras' : (isCrianca ? 'crianca' : (isDiscurso ? 'discurso' : (isJoias ? 'joias' : (isLivro ? 'livro' : (isRevisao ? 'revisao' : 'comentario')))));

      // 1. Tenta API do Vercel (/api/gemini)
      try {
        const res = await fetch('/api/gemini', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question, prompt, context, tipo: tipoEnvio, perfilModo: modoPerfil, librasModo: modoLibras })
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.resposta) return data.resposta;
        }
      } catch (err) {}

      // 2. Chamada Direta à API do Gemini (GitHub Pages ou PWA)
      const apiKey = localStorage.getItem('gemini_api_key') || GEMINI_DEFAULT_KEY;
      if (apiKey) {
        let systemPrompt = "";
        let instr = "";

        if (isLibras) {
          systemPrompt = isCrianca
            ? "Você é um instrutor fluente em LIBRAS ajudando uma CRIANÇA das Testemunhas de Jeová com base na fonte oficial https://www.jw.org/bzs/. Resuma o comentário em 1 ou 2 frases curtíssimas em GLOSAS (letras MAIÚSCULAS, sem artigos/preposições), 1 dica simples de expressão facial (MNM) e 1 frase curta em português. Nunca faça rascunhos em inglês."
            : "Você é um instrutor fluente em LIBRAS das Testemunhas de Jeová usando como referência oficial o site https://www.jw.org/bzs/. Seu objetivo é RESUMIR a resposta para o comentário da reunião diretamente no modo GLOSAS (20 a 35s). Entregue: 1) 🤟 GLOSAS (RESUMO): 2 a 3 linhas curtas em MAIÚSCULAS na ordem visual (Tópico-Comentário), usando // para pausas, sem artigos ou preposições; 2) 😊 MNM: 1 linha curta com expressão facial/corporal; 3) 📝 RESUMO EM PORTUGUÊS: 1 frase curta. Nunca faça textos longos nem rascunhos em inglês.";
          instr = "Resuma a resposta para o comentário da reunião no modo GLOSAS (MAIÚSCULAS) seguindo a referência oficial jw.org/bzs, com MNM rápido e 1 frase de resumo em português.";
        } else if (isCrianca) {
          systemPrompt = "Você é um assistente amoroso que ajuda uma CRIANÇA das Testemunhas de Jeová (entre 6 e 11 anos) a preparar seu comentário para a reunião congregacional. Seu objetivo é formular uma resposta SUPER SIMPLES, CURTA e FÁCIL (apenas 1 ou 2 frases curtas, no máximo 15 a 20 segundos) em português do Brasil, para a criança ler ou falar no microfone. Diretrizes estritas: Máximo de 1 a 2 frases curtas (cerca de 15 a 30 palavras no total). Use vocabulário simples, claro e carinhoso (ex: 'Jeová é nosso amigo', 'Jeová cuida da gente', 'Devemos obedecer aos pais', 'Podemos ajudar os amigos'). Nunca use termos difíceis. Comece direto como uma criança falando (ex: 'Eu aprendi que...', 'Nós podemos...', 'Isso mostra que Jeová...'). Nunca faça rascunhos em inglês nem prefixos como '*Attempt*'.";
          instr = "Formule um comentário infantil super simples e curto de 1 a 2 frases para a criança responder no microfone.";
        } else if (isDiscurso) {
          systemPrompt = "Você é um orador e instrutor experiente das Testemunhas de Jeová preparando um esboço completo de discurso de 10 minutos (Tesouros da Palavra de Deus). Seu objetivo é gerar um ESBOÇO COMPLETO E BEM ESTRUTURADO com Começo (Introdução 1-2 min), Meio (Corpo 6-7 min com pontos bíblicos e textos lidos) e Fim (Conclusão motivadora 1-2 min) em português do Brasil com tópicos limpos.";
          instr = "Formule o esboço completo do discurso de 10 minutos com Introdução, Desenvolvimento (com textos bíblicos) e Conclusão motivadora.";
        } else if (isJoias) {
          systemPrompt = "Você é um pesquisador e publicador dedicado das Testemunhas de Jeová participando na parte 'Encontre Joias Espirituais' da reunião de meio de semana. O usuário quer extrair meditações profundas da leitura bíblica da semana para MELHORAR SUA RELAÇÃO PESSOAL COM JEOVÁ. Diretrizes estritas: Identifique versículos específicos da leitura da semana indicada, explique o que revelam sobre as qualidades de Jeová (amor, misericórdia, lealdade, soberania, justiça) e forneça meditações práticas e calorosas para fortalecer a intimidade, oração e amizade com Deus. Formate em pontos claros, prontos para anotação pessoal ou para comentar na congregação.";
          instr = "Identifique as joias da leitura bíblica indicadas e mostre como fortalecem nossa relação com Jeová.";
        } else if (isLivro) {
          systemPrompt = "Você é um publicador experiente das Testemunhas de Jeová preparando um comentário para a parte 'Estudo Bíblico de Congregação' (livro 'Coragem'). Formule uma resposta objetiva, calorosa e bíblica de 30 a 45 segundos respondendo à pergunta com lições práticas de fé e obediência.";
          instr = "Formule o comentário ideal de 30 a 45 segundos para a pergunta do estudo de livro.";
        } else if (isRevisao) {
          systemPrompt = "Você é um publicador experiente das Testemunhas de Jeová preparando um comentário para as perguntas de recapitulação / revisão final do Estudo de A Sentinela. Seu objetivo é sintetizar os ensinamentos bíblicos centrais do artigo de estudo para responder à pergunta de recapitulação de forma clara, calorosa e memorável (cerca de 30 a 60 segundos). Diretrizes estritas: Responda diretamente à pergunta recapitulando o estudo, com lições práticas e tom caloroso e natural. Nunca use rascunhos em inglês nem prefixos como '*Attempt*'.";
          instr = "Formule uma resposta de recapitulação direta, bíblica e memorável de 30 a 60 segundos para a pergunta final de A Sentinela.";
        } else {
          systemPrompt = "Você é um publicador experiente das Testemunhas de Jeová preparando um comentário para a reunião congregacional. Seu objetivo é formular o comentário FINAL pronto para ser falado no microfone (cerca de 30 a 45 segundos). Diretrizes estritas: Responda DIRETAMENTE com o comentário em português do Brasil, caloroso, respeitoso e natural. Comece direto no assunto. NUNCA faça rascunhos, nunca pense em voz alta e nunca use prefixos como '*Attempt*'.";
          instr = "Formule o comentário final objetivo e natural de 30 a 45 segundos em português.";
        }

        const requestBody = {
          contents: [{
            role: "user",
            parts: [{ text: \`CONTEXTO DA MATÉRIA:\\n\${context || ''}\\n\\nPERGUNTA OU PONTO:\\n\${question || prompt}\\n\\nINSTRUÇÃO: \${instr}\` }]
          }],
          systemInstruction: { parts: [{ text: systemPrompt }] },
          generationConfig: { temperature: isCrianca ? 0.3 : 0.5, maxOutputTokens: isCrianca ? 300 : ((isDiscurso || isJoias || isLivro || isRevisao) ? 2000 : 1000) }
        };

        const modelos = ['gemini-3.5-flash', 'gemini-3.5-flash-lite', 'gemini-3.8-flash'];
        for (const m of modelos) {
          try {
            const res = await fetch(\`https://generativelanguage.googleapis.com/v1beta/models/\${m}:generateContent?key=\${apiKey}\`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(requestBody)
            });
            if (res.ok) {
              const data = await res.json();
              let text = data.candidates?.[0]?.content?.parts?.[0]?.text;
              if (text) {
                text = text
                  .replace(/\\*+Attempt\\s*[0-9]+[\\s\\S]*?(?=(\\n\\n|\\"|[A-ZÀ-Ú]))/gi, '')
                  .replace(/^(Aqui está uma sugestão|Comentário sugerido|Sugestão de resposta):?\\s*/i, '')
                  .trim();
                return text;
              }
            }
          } catch (e) {}
        }
      }

      return null;
    }

    function dispensarDicaAssistente() {
      try {
        localStorage.setItem('jw_assistente_dica_vista', '1');
      } catch (e) {}
      const card = document.getElementById('card-assistente-dica');
      if (card) {
        card.remove();
      }
    }

    function verificarDicaAssistente() {
      try {
        if (localStorage.getItem('jw_assistente_dica_vista') === '1') {
          const card = document.getElementById('card-assistente-dica');
          if (card) {
            card.remove();
          }
        }
      } catch (e) {}
    }

    async function responderComIA(pergunta, textoMateria = "", targetTextareaId = "", btnElement = null, tipo = "comentario") {
      dispensarDicaAssistente();
      const modoPerfil = obterModoPerfil();
      const modoLibras = obterModoLibras();
      const isCrianca = modoPerfil === 'crianca' || tipo === 'crianca';
      const isLibras = modoLibras || tipo === 'libras' || (pergunta || '').toLowerCase().includes('libras') || (pergunta || '').toLowerCase().includes('glosa');
      const isDiscurso = !isCrianca && !isLibras && (tipo === 'discurso' || (pergunta || '').toLowerCase().includes('discurso') || (pergunta || '').toLowerCase().includes('esboço'));
      const isJoias = !isCrianca && !isLibras && (tipo === 'joias' || (pergunta || '').toLowerCase().includes('joias espirituais') || (pergunta || '').toLowerCase().includes('relação com jeová'));
      const isLivro = !isCrianca && !isLibras && (tipo === 'livro' || (pergunta || '').toLowerCase().includes('estudo bíblico') || (textoMateria || '').toLowerCase().includes('livro:'));
      const isRevisao = !isCrianca && !isLibras && (tipo === 'revisao' || (pergunta || '').toLowerCase().includes('recapitulação') || (pergunta || '').toLowerCase().includes('revisão') || (pergunta || '').toLowerCase().includes('como responderia') || (pergunta || '').toLowerCase().includes('o que você aprendeu com'));
      const tipoChamada = isLibras ? 'libras' : (isCrianca ? 'crianca' : (isDiscurso ? 'discurso' : (isJoias ? 'joias' : (isLivro ? 'livro' : (isRevisao ? 'revisao' : 'comentario')))));

      // Feedback visual no botão que foi clicado
      let btnOriginalHtml = "";
      if (btnElement) {
        btnOriginalHtml = btnElement.innerHTML;
        btnElement.disabled = true;
        btnElement.innerHTML = '<span class="animate-pulse">⏳</span> Gerando...';
      }

      // Se houver textarea de destino, atualiza o placeholder imediatamente
      let area = null;
      if (targetTextareaId) {
        area = document.getElementById(targetTextareaId);
        if (area && !area.value.trim()) {
          area.placeholder = isLibras
            ? "🤟 O Gemini está resumindo seu comentário em GLOSAS de Libras..."
            : (isCrianca
                ? "✦ O Gemini está preparando uma resposta bem curtinha e fácil para você comentar..."
                : (isDiscurso
                    ? "✦ O Gemini está estruturando o esboço completo do discurso de 10 min (Introdução, Desenvolvimento e Conclusão)..."
                    : (isJoias
                        ? "✦ O Gemini está pesquisando a leitura bíblica da semana e extraindo joias para fortalecer sua relação com Jeová..."
                        : (isLivro
                            ? "✦ O Gemini está analisando o relato do livro Coragem e formulando seu comentário..."
                            : (isRevisao
                                ? "✦ O Gemini está sintetizando os pontos principais do artigo para esta resposta de recapitulação..."
                                : "✦ O Gemini está formulando uma resposta objetiva (30 a 45s)...")))));
        }
      }

      const contexto = textoMateria
        ? \`TEXTO DA MATÉRIA / PARÁGRAFO:\\n"\${textoMateria}"\\n\\nSEMANA: Semana \${semanaAtiva} (\${modoAtual === 'meio_semana' ? 'Vida e Ministério' : 'A Sentinela'})\`
        : \`Semana \${semanaAtiva} (\${modoAtual === 'meio_semana' ? 'Vida e Ministério' : 'A Sentinela'})\`;

      const respostaIA = await chamarGeminiIA({ question: pergunta, context: contexto, tipo: tipoChamada });
      const fallbackMsg = isLibras
        ? "🤟 GLOSA (RESUMO): JEOVÁ AMOR GRANDE // NÓS APRENDER, OBEDECER, CORAÇÃO ALEGRE!\\n😊 MNM: Expressão afirmativa, sorriso suave, acenar cabeça.\\n📝 Resumo: Jeová nos ama muito e ficamos alegres ao obedecer a Ele."
        : (isCrianca
        ? "Aprendi que Jeová é muito bondoso e sempre nos ajuda. Quando somos obedientes e amorosos com nossos pais e amigos, deixamos Jeová muito alegre!"
        : (isDiscurso 
            ? "Esboço do discurso preparado com base no tema e nos textos indicados."
            : (isJoias 
                ? "Na leitura desta semana, aprendemos como Jeová nos acolhe e perdoa com ternura quando o buscamos de todo o coração. Meditar em sua misericórdia e lealdade aprofunda nossa confiança e nos motiva a manter uma oração constante e sincera."
                : (isLivro
                    ? "Podemos comentar que o exemplo destacado neste relato nos ensina a confiar plenamente nas orientações de Jeová, mesmo em situações desafiadoras. Quando mostramos verdadeira coragem e obedecemos de coração, Jeová sempre nos sustenta."
                    : (isRevisao
                        ? "Podemos responder recapitulando que a principal lição deste estudo é confiar plenamente em Jeová e colocar em prática os princípios bíblicos com amor e humildade no dia a dia."
                        : "Podemos comentar que agir com base no amor e no perdão cristão mantém a união da congregação.")))));
      const respostaFinal = respostaIA || (isLibras ? fallbackMsg : (textoMateria || fallbackMsg));

      // Restaura o botão
      if (btnElement) {
        btnElement.disabled = false;
        btnElement.innerHTML = btnOriginalHtml;
      }

      // Preenche diretamente o campo Minhas Anotações sem mudar de ecrã nem abrir gavetas
      if (area) {
        area.value = respostaFinal;
        area.style.height = 'auto';
        const minH = isCrianca ? 50 : (isDiscurso ? 240 : (isJoias ? 180 : 70));
        area.style.height = Math.max(minH, area.scrollHeight + 12) + 'px';
        
        // Efeito visual de destaque (brilho verde esmeralda, âmbar, bordô ou roxo para revisão)
        const ringCor = isCrianca ? 'ring-amber-400' : (isJoias ? 'ring-amber-500' : (isLivro ? 'ring-[#9e2a2b]' : (isRevisao ? 'ring-purple-600' : 'ring-emerald-500')));
        const bgCor = isCrianca ? 'bg-amber-50/50' : (isJoias ? 'bg-amber-50/40' : (isLivro ? 'bg-rose-50/40' : (isRevisao ? 'bg-purple-50/40' : 'bg-emerald-50/40')));
        area.classList.add('ring-2', ringCor, bgCor, 'transition', 'duration-300');
        setTimeout(() => {
          area.classList.remove('ring-2', ringCor, bgCor);
        }, 2500);

        // Feedback sutil inline logo abaixo do campo
        let feedbackEl = document.getElementById('feedback-' + targetTextareaId);
        if (!feedbackEl) {
          feedbackEl = document.createElement('div');
          feedbackEl.id = 'feedback-' + targetTextareaId;
          feedbackEl.className = "text-[11px] text-emerald-700 font-semibold mt-1 flex items-center gap-1 transition duration-300";
          area.parentNode.appendChild(feedbackEl);
        }
        const btnCopiarRapido = '<button type="button" onclick="copiarTexto(\\'' + targetTextareaId + '\\', this)" class="ml-auto inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-[11px] font-bold border border-emerald-300 shadow-3xs cursor-pointer transition">📋 Copiar Resposta</button>';
        feedbackEl.innerHTML = (isLibras
          ? '<span>🤟 Roteiro em Libras estruturado e salvo!</span>'
          : (isCrianca
              ? '<span>🧒 Resposta simples para criança preparada!</span>'
              : (isDiscurso
                  ? '<span>✅ Esboço completo do discurso pronto!</span>'
                  : (isJoias
                      ? '<span>💎 Joias espirituais identificadas!</span>'
                      : (isLivro
                          ? '<span>📖 Comentário do Livro pronto!</span>'
                          : (isRevisao
                              ? '<span>📋 Resposta de recapitulação pronta!</span>'
                              : '<span>✅ Comentário formulado com Gemini!</span>')))))) + btnCopiarRapido;
        setTimeout(() => {
          if (feedbackEl) feedbackEl.innerHTML = '';
        }, 4000);

        // Salva silenciosamente no localStorage e no Supabase
        salvarTudo(true);
      }

    }

    function irParaAnotacao(id) {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.focus();
      }
    }

    function atualizarChips() {}

    // ==========================================
    // SISTEMA DE AUTENTICAÇÃO E PERFIS DO USUÁRIO (SUPABASE AUTH)
    // ==========================================
    function obterUsuarioLogado() {
      try {
        const raw = localStorage.getItem('jw_auth_user');
        if (raw) return JSON.parse(raw);
      } catch (e) {}
      return null;
    }

    function obterPerfilAtivo() {
      const user = obterUsuarioLogado();
      if (user && user.id) {
        return {
          id: user.id,
          nome: user.displayName || user.email.split('@')[0],
          email: user.email,
          isLoggedIn: true,
          token: user.token
        };
      }
      return {
        id: 'convidado-local',
        nome: 'Convidado',
        email: null,
        isLoggedIn: false,
        token: null
      };
    }

    function inicializarPerfilUsuario() {
      atualizarUIAuth();
      atualizarUIModoPerfil();
      atualizarUIModoLibras();
    }

    function atualizarUIAuth() {
      const perfil = obterPerfilAtivo();
      const txtNome = document.getElementById('txt-nome-perfil');
      const txtBottom = document.getElementById('txt-bottom-auth');
      const iconStatus = document.getElementById('icon-auth-status');
      const btnHeader = document.getElementById('btn-auth-header');

      if (perfil.isLoggedIn) {
        if (txtNome) txtNome.innerText = perfil.nome;
        if (txtBottom) txtBottom.innerText = perfil.nome;
        if (iconStatus) iconStatus.innerText = '👤';
        if (btnHeader) {
          btnHeader.classList.remove('bg-amber-400', 'text-[#4a3b69]');
          btnHeader.classList.add('bg-white/15', 'text-white');
        }
      } else {
        if (txtNome) txtNome.innerText = 'Entrar';
        if (txtBottom) txtBottom.innerText = 'Entrar';
        if (iconStatus) iconStatus.innerText = '🔐';
        if (btnHeader) {
          btnHeader.classList.remove('bg-white/15', 'text-white');
          btnHeader.classList.add('bg-amber-400', 'text-[#4a3b69]');
        }
      }
    }

    function abrirModalAuthOuPerfil() {
      const perfil = obterPerfilAtivo();
      if (perfil.isLoggedIn) {
        abrirModalPerfil();
      } else {
        abrirModalAuth('login');
      }
    }

    function abrirModalAuth(modo = 'login') {
      alternarAbaAuth(modo);
      document.getElementById('modal-auth').classList.remove('hidden');
    }

    function fecharModalAuth() {
      document.getElementById('modal-auth').classList.add('hidden');
      limparFeedbackAuth();
    }

    function alternarAbaAuth(modo) {
      limparFeedbackAuth();
      const formLogin = document.getElementById('form-auth-login');
      const formSignup = document.getElementById('form-auth-signup');
      const tabLogin = document.getElementById('tab-auth-login');
      const tabSignup = document.getElementById('tab-auth-signup');

      if (modo === 'login') {
        formLogin.classList.remove('hidden');
        formSignup.classList.add('hidden');
        tabLogin.classList.add('border-[#4a3b69]', 'text-[#4a3b69]');
        tabLogin.classList.remove('border-transparent', 'text-[#6c757d]');
        tabSignup.classList.remove('border-[#4a3b69]', 'text-[#4a3b69]');
        tabSignup.classList.add('border-transparent', 'text-[#6c757d]');
        setTimeout(() => {
          const inp = document.getElementById('auth-login-email');
          if (inp) inp.focus();
        }, 80);
      } else {
        formSignup.classList.remove('hidden');
        formLogin.classList.add('hidden');
        tabSignup.classList.add('border-[#4a3b69]', 'text-[#4a3b69]');
        tabSignup.classList.remove('border-transparent', 'text-[#6c757d]');
        tabLogin.classList.remove('border-[#4a3b69]', 'text-[#4a3b69]');
        tabLogin.classList.add('border-transparent', 'text-[#6c757d]');
        setTimeout(() => {
          const inp = document.getElementById('auth-signup-nome');
          if (inp) inp.focus();
        }, 80);
      }
    }

    function exibirFeedbackAuth(msg, tipo = 'erro') {
      const fb = document.getElementById('auth-feedback-msg');
      if (!fb) return;
      fb.innerText = msg;
      fb.classList.remove('hidden', 'bg-rose-50', 'text-rose-700', 'border-rose-200', 'bg-emerald-50', 'text-emerald-700', 'border-emerald-200');
      if (tipo === 'erro') {
        fb.classList.add('bg-rose-50', 'text-rose-700', 'border', 'border-rose-200');
      } else {
        fb.classList.add('bg-emerald-50', 'text-emerald-700', 'border', 'border-emerald-200');
      }
    }

    function limparFeedbackAuth() {
      const fb = document.getElementById('auth-feedback-msg');
      if (fb) {
        fb.innerText = '';
        fb.classList.add('hidden');
      }
    }

    async function fazerLogin(event) {
      if (event) event.preventDefault();
      const emailOrUser = document.getElementById('auth-login-email').value.trim();
      const password = document.getElementById('auth-login-password').value;
      const btn = document.getElementById('btn-auth-submit');

      if (!emailOrUser || !password) {
        exibirFeedbackAuth('Por favor, informe seu usuário/e-mail e senha.', 'erro');
        return;
      }

      const email = emailOrUser.includes('@') ? emailOrUser : (emailOrUser.toLowerCase() + '@jwstudy.local');

      btn.disabled = true;
      btn.innerHTML = '<span class="animate-pulse">⏳</span> Entrando...';

      try {
        const res = await fetch(\`\${SUPABASE_CONFIG.url}/auth/v1/token?grant_type=password\`, {
          method: 'POST',
          headers: {
            'apikey': SUPABASE_CONFIG.key,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (!res.ok) {
          const errMsg = data.error_description || data.msg || data.message || 'Usuário ou senha incorretos.';
          exibirFeedbackAuth(errMsg, 'erro');
          btn.disabled = false;
          btn.innerHTML = 'Entrar na Minha Conta';
          return;
        }

        const displayName = data.user?.user_metadata?.display_name || emailOrUser.split('@')[0];
        const sessionData = {
          id: data.user.id,
          email: data.user.email,
          displayName,
          token: data.access_token,
          refreshToken: data.refresh_token
        };

        localStorage.setItem('jw_auth_user', JSON.stringify(sessionData));
        atualizarUIAuth();
        fecharModalAuth();

        // Carrega anotações exclusivas do usuário logado
        await carregarNotasSalvas();
        alert(\`🎉 Bem-vindo, \${displayName}! Suas anotações pessoais foram carregadas.\`);
      } catch (err) {
        exibirFeedbackAuth('Erro de conexão ao tentar fazer login.', 'erro');
      } finally {
        btn.disabled = false;
        btn.innerHTML = 'Entrar na Minha Conta';
      }
    }

    async function fazerCadastro(event) {
      if (event) event.preventDefault();
      const nome = document.getElementById('auth-signup-nome').value.trim();
      const emailOrUser = document.getElementById('auth-signup-email').value.trim();
      const password = document.getElementById('auth-signup-password').value;
      const btn = document.getElementById('btn-signup-submit');

      if (!nome || !emailOrUser || !password) {
        exibirFeedbackAuth('Preencha todos os campos para criar sua conta.', 'erro');
        return;
      }

      if (password.length < 6) {
        exibirFeedbackAuth('A senha deve ter pelo menos 6 dígitos.', 'erro');
        return;
      }

      const email = emailOrUser.includes('@') ? emailOrUser : (emailOrUser.toLowerCase() + '@jwstudy.local');

      btn.disabled = true;
      btn.innerHTML = '<span class="animate-pulse">⏳</span> Criando conta...';

      try {
        const res = await fetch(\`\${SUPABASE_CONFIG.url}/auth/v1/signup\`, {
          method: 'POST',
          headers: {
            'apikey': SUPABASE_CONFIG.key,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email,
            password,
            data: { display_name: nome }
          })
        });

        const data = await res.json();

        if (!res.ok) {
          const errMsg = data.msg || data.message || data.error_description || 'Falha ao criar conta.';
          exibirFeedbackAuth(errMsg, 'erro');
          btn.disabled = false;
          btn.innerHTML = 'Criar Minha Conta Grátis';
          return;
        }

        const sessionData = {
          id: data.user?.id || data.id,
          email: data.user?.email || email,
          displayName: nome,
          token: data.access_token,
          refreshToken: data.refresh_token
        };

        localStorage.setItem('jw_auth_user', JSON.stringify(sessionData));
        atualizarUIAuth();
        fecharModalAuth();

        // Salva as notas atuais para esse novo usuário
        await salvarTudo(true);
        alert(\`🎉 Conta criada com sucesso! Bem-vindo, \${nome}. Suas anotações agora estão salvas na sua conta.\`);
      } catch (err) {
        exibirFeedbackAuth('Erro de conexão ao criar conta.', 'erro');
      } finally {
        btn.disabled = false;
        btn.innerHTML = 'Criar Minha Conta Grátis';
      }
    }

    function fazerLogout() {
      if (!confirm('Deseja realmente sair da sua conta? Suas anotações salvas na nuvem estão seguras.')) return;
      localStorage.removeItem('jw_auth_user');
      atualizarUIAuth();
      fecharModalPerfil();

      // Limpa os campos da tela para privacidade
      document.querySelectorAll('textarea').forEach(t => {
        t.value = '';
        t.style.height = 'auto';
      });

      alert('Você saiu da sua conta. Agora você está no modo visitante.');
    }

    function obterModoPerfil() {
      try {
        return localStorage.getItem('jw_modo_perfil') || 'adulto';
      } catch (e) {
        return 'adulto';
      }
    }

    function atualizarUIModoPerfil() {
      const modo = obterModoPerfil();
      const btnAdulto = document.getElementById('btn-perfil-adulto');
      const btnCrianca = document.getElementById('btn-perfil-crianca');
      const bannerCrianca = document.getElementById('banner-modo-crianca');
      const badgeModal = document.getElementById('badge-perfil-modal');
      const cardAdulto = document.getElementById('card-sel-adulto');
      const cardCrianca = document.getElementById('card-sel-crianca');

      if (modo === 'crianca') {
        if (btnCrianca) {
          btnCrianca.className = "px-2 py-1 rounded-md transition text-xs font-bold flex items-center gap-1 bg-amber-400 text-amber-950 shadow-xs border border-amber-500";
        }
        if (btnAdulto) {
          btnAdulto.className = "px-2 py-1 rounded-md transition text-xs font-semibold flex items-center gap-1 text-white/80 hover:text-white bg-transparent";
        }
        if (bannerCrianca) bannerCrianca.classList.remove('hidden');
        if (badgeModal) {
          badgeModal.innerText = "Criança (Simples & Curto)";
          badgeModal.className = "text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900";
        }
        if (cardCrianca) {
          cardCrianca.className = "p-2.5 rounded-lg border text-left transition flex flex-col gap-1 border-amber-500 bg-amber-50 ring-2 ring-amber-400";
        }
        if (cardAdulto) {
          cardAdulto.className = "p-2.5 rounded-lg border text-left transition flex flex-col gap-1 border-[#dee2e6] bg-white";
        }
      } else {
        if (btnAdulto) {
          btnAdulto.className = "px-2 py-1 rounded-md transition text-xs font-bold flex items-center gap-1 bg-white text-[#4a3b69] shadow-xs";
        }
        if (btnCrianca) {
          btnCrianca.className = "px-2 py-1 rounded-md transition text-xs font-semibold flex items-center gap-1 text-white/80 hover:text-white bg-transparent";
        }
        if (bannerCrianca) bannerCrianca.classList.add('hidden');
        if (badgeModal) {
          badgeModal.innerText = "Adulto (Completo)";
          badgeModal.className = "text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-[#4a3b69]";
        }
        if (cardAdulto) {
          cardAdulto.className = "p-2.5 rounded-lg border text-left transition flex flex-col gap-1 border-[#4a3b69] bg-purple-50 ring-2 ring-purple-400";
        }
        if (cardCrianca) {
          cardCrianca.className = "p-2.5 rounded-lg border text-left transition flex flex-col gap-1 border-[#dee2e6] bg-white";
        }
      }
    }

    async function alternarPerfilEstudo(novoModo) {
      const atual = obterModoPerfil();
      if (atual === novoModo) return;

      // Salva silenciosamente as anotações do perfil atual antes de alternar
      await salvarTudo(true);

      // Define novo perfil e atualiza interface
      localStorage.setItem('jw_modo_perfil', novoModo);
      atualizarUIModoPerfil();

      // Carrega anotações do perfil recém-selecionado
      await carregarNotasSalvas();
    }

    function obterModoLibras() {
      try {
        return localStorage.getItem('jw_modo_libras') === '1';
      } catch (e) {
        return false;
      }
    }

    function atualizarUIModoLibras() {
      const ativo = obterModoLibras();
      const banner = document.getElementById('banner-modo-libras');
      const badgeTab = document.getElementById('badge-tab-libras-ativo');
      const btnToggleHub = document.getElementById('btn-toggle-modo-libras');

      if (banner) {
        if (ativo) banner.classList.remove('hidden');
        else banner.classList.add('hidden');
      }
      if (badgeTab) {
        if (ativo) badgeTab.classList.remove('hidden');
        else badgeTab.classList.add('hidden');
      }
      if (btnToggleHub) {
        if (ativo) {
          btnToggleHub.innerHTML = '✅ Modo Glosas ATIVO';
          btnToggleHub.className = 'px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-xs cursor-pointer';
        } else {
          btnToggleHub.innerHTML = '🔓 Ativar Modo Glosas';
          btnToggleHub.className = 'px-4 py-2 rounded-xl bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-300 text-xs font-bold transition shadow-xs cursor-pointer';
        }
      }
    }

    function alternarModoLibras(ativo) {
      try {
        localStorage.setItem('jw_modo_libras', ativo ? '1' : '0');
      } catch (e) {}
      atualizarUIModoLibras();
    }

    function abrirModalPerfil() {
      const perfil = obterPerfilAtivo();
      const txtNome = document.getElementById('txt-perfil-display-nome');
      const txtEmail = document.getElementById('txt-perfil-email');
      const txtIniciais = document.getElementById('txt-perfil-iniciais');

      if (txtNome) txtNome.innerText = perfil.nome;
      if (txtEmail) txtEmail.innerText = perfil.email || 'Perfil Local';
      if (txtIniciais) {
        const partes = (perfil.nome || 'U').split(' ');
        const inits = (partes[0]?.[0] || 'U') + (partes[1]?.[0] || '');
        txtIniciais.innerText = inits.toUpperCase();
      }
      atualizarUIModoPerfil();
      document.getElementById('modal-perfil').classList.remove('hidden');
    }

    function fecharModalPerfil() {
      document.getElementById('modal-perfil').classList.add('hidden');
    }

    // Salva notas no Supabase e no localStorage com isolamento de perfil (Adulto x Criança)
    async function salvarTudo(silencioso = false) {
      const perfil = obterPerfilAtivo();
      const modoPerfil = obterModoPerfil();
      const textareas = document.querySelectorAll('textarea');
      const notas = {};
      textareas.forEach(t => {
        if (t.id && t.value.trim()) {
          notas[t.id] = t.value.trim();
        }
      });

      const localKey = modoPerfil === 'crianca'
        ? \`jw_notas_\${perfil.id}_crianca_\${semanaAtiva}_\${modoAtual}\`
        : \`jw_notas_\${perfil.id}_\${semanaAtiva}_\${modoAtual}\`;

      // 1. Salva localmente com chave isolada por perfil e modo (Adulto / Criança)
      localStorage.setItem(localKey, JSON.stringify(notas));

      // 2. Se for visitante não logado, orienta amigavelmente se não for silencioso
      if (!perfil.isLoggedIn) {
        if (!silencioso) {
          if (confirm('Anotações salvas localmente neste aparelho!\\n\\nDeseja ENTRAR ou CRIAR UMA CONTA gratuita para sincronizar automaticamente entre o celular e o computador?')) {
            abrirModalAuth('signup');
          }
        }
        return;
      }

      // 3. Salva na nuvem no Supabase com user_id do perfil e item_key isolado
      try {
        const authToken = perfil.token ? ('Bearer ' + perfil.token) : ('Bearer ' + SUPABASE_CONFIG.key);
        const itemKey = modoPerfil === 'crianca' ? 'todas_crianca' : 'todas';

        // Verifica se já existe registro para atualizar (PATCH) ou criar (POST)
        const checkRes = await fetch(
          \`\${SUPABASE_CONFIG.url}/rest/v1/user_notes?user_id=eq.\${encodeURIComponent(perfil.id)}&year=eq.2026&week_number=eq.\${semanaAtiva}&meeting_type=eq.\${modoAtual}&item_key=eq.\${itemKey}&select=id\`,
          {
            headers: {
              'apikey': SUPABASE_CONFIG.key,
              'Authorization': authToken
            }
          }
        );

        let rowId = null;
        if (checkRes.ok) {
          const rows = await checkRes.json();
          if (rows && rows.length > 0) rowId = rows[0].id;
        }

        const payload = {
          user_id: perfil.id,
          year: 2026,
          week_number: semanaAtiva,
          meeting_type: modoAtual,
          item_key: itemKey,
          note_text: JSON.stringify(notas),
          updated_at: new Date().toISOString()
        };

        let res;
        if (rowId) {
          res = await fetch(\`\${SUPABASE_CONFIG.url}/rest/v1/user_notes?id=eq.\${rowId}\`, {
            method: 'PATCH',
            headers: {
              'apikey': SUPABASE_CONFIG.key,
              'Authorization': authToken,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
          });
        } else {
          res = await fetch(\`\${SUPABASE_CONFIG.url}/rest/v1/user_notes\`, {
            method: 'POST',
            headers: {
              'apikey': SUPABASE_CONFIG.key,
              'Authorization': authToken,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
          });
        }

        if (res.ok) {
          if (!silencioso) alert(\`✅ Anotações sincronizadas com sucesso na conta "\${perfil.nome}" (\${modoPerfil === 'crianca' ? 'Perfil Criança' : 'Perfil Adulto'})!\`);
          return;
        }
      } catch (e) {
        console.warn('Erro ao salvar no Supabase:', e.message);
      }

      if (!silencioso) alert(\`✅ Anotações salvas no seu dispositivo (\${modoPerfil === 'crianca' ? 'Perfil Criança' : 'Perfil Adulto'})!\`);
    }

    // ==========================================
    // RENDERIZADOR 3: LIBRAS (LÍNGUA BRASILEIRA DE SINAIS)
    // ==========================================
    function renderizarLibras() {
      const dadosMeio = bancoSemanasJW[semanaAtiva]?.meioSemana;
      const dadosSent = bancoSemanasJW[semanaAtiva]?.fimSemana;
      
      const badgeEl = document.getElementById('badge-tipo-pub');
      const titEl = document.getElementById('titulo-materia');
      const subTitEl = document.getElementById('subtitulo-materia');
      if (badgeEl) badgeEl.innerText = "🤟 Libras (Língua de Sinais)";
      if (titEl) titEl.innerText = "Orientador & Respostas em Libras";
      if (subTitEl) subTitEl.innerText = (dadosMeio?.titulo || \`Semana \${semanaAtiva}\`) + " — " + (dadosSent?.titulo || "");

      const leitor = document.getElementById('conteudo-leitor');
      if (!leitor) return;
      let html = '';

      // Banner Principal de Libras
      html += \`
        <div class="rounded-2xl border-2 border-emerald-500/30 bg-gradient-to-r from-emerald-50 via-teal-50/50 to-white p-5 sm:p-6 mb-6 shadow-sm">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="flex items-start gap-3.5">
              <span class="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold text-2xl shadow-xs shrink-0">
                🤟
              </span>
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-md">
                    Língua Brasileira de Sinais
                  </span>
                  <span class="text-[10px] text-[#6c757d] font-semibold">Semana \${semanaAtiva}</span>
                </div>
                <h2 class="text-base sm:text-lg font-bold text-[#212529] mt-1">
                  Guia de Respostas e Estrutura Visual em Libras
                </h2>
                <p class="text-xs text-[#495057] mt-1 leading-relaxed">
                  Ajuda prática para publicadores surdos, intérpretes e estudantes estruturarem comentários usando <strong>Glosas</strong>, <strong>Expressões Faciais Não Manuais (MNM)</strong> e <strong>Classificadores Espaciais</strong>.
                </p>
              </div>
            </div>

            <!-- Botão Direto JW.ORG Libras -->
            <a href="https://www.jw.org/bzs/" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition flex items-center gap-2 shadow-xs shrink-0 self-start sm:self-auto" title="Assistir aos vídeos oficiais da reunião em Libras no site jw.org">
              <span>▶️</span> Assistir no JW.ORG (bzs)
            </a>
          </div>
        </div>
      \`;

      // 0. MODO PREPARAÇÃO DA REUNIÃO EM LIBRAS (GLOSAS)
      html += \`
        <div class="rounded-2xl border-2 border-emerald-500/40 bg-emerald-50/70 p-4 sm:p-5 mb-6 shadow-2xs space-y-3">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-200/70 px-2 py-0.5 rounded-md">
                  Preparação Completa da Reunião
                </span>
                <a href="https://www.jw.org/bzs/" target="_blank" rel="noopener noreferrer" class="text-[10px] font-bold text-emerald-700 underline hover:text-emerald-900">
                  Fonte Oficial: jw.org/bzs ↗
                </a>
              </div>
              <h3 class="text-sm sm:text-base font-bold text-[#212529] mt-1">
                Modo Preparação em Libras (Glosas Resumidas)
              </h3>
              <p class="text-xs text-[#495057] mt-0.5">
                Com este modo ativado, <strong>todas as respostas geradas</strong> nas abas <em>Vida e Ministério</em> e <em>A Sentinela</em> são resumidas automaticamente em <strong>GLOSAS</strong> para o seu comentário.
              </p>
            </div>
            <button id="btn-toggle-modo-libras" onclick="alternarModoLibras(!obterModoLibras())" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-xs cursor-pointer shrink-0 self-start sm:self-auto">
              ✅ Modo Glosas ATIVO
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <button onclick="alternarModoLibras(true); alternarModoReuniao('meio_semana')" class="p-3 rounded-xl bg-white border border-emerald-300 hover:border-emerald-600 hover:bg-emerald-50 text-left transition flex items-center justify-between gap-2 shadow-3xs cursor-pointer">
              <div class="flex items-center gap-2.5">
                <span class="text-lg">📖</span>
                <div>
                  <span class="text-xs font-bold text-[#212529] block">Preparar Vida e Ministério em Glosas</span>
                  <span class="text-[10px] text-[#6c757d]">Joias, Livro Coragem e partes em Libras</span>
                </div>
              </div>
              <span class="text-emerald-700 font-bold text-sm">→</span>
            </button>
            <button onclick="alternarModoLibras(true); alternarModoReuniao('sentinela')" class="p-3 rounded-xl bg-white border border-emerald-300 hover:border-emerald-600 hover:bg-emerald-50 text-left transition flex items-center justify-between gap-2 shadow-3xs cursor-pointer">
              <div class="flex items-center gap-2.5">
                <span class="text-lg">📘</span>
                <div>
                  <span class="text-xs font-bold text-[#212529] block">Preparar A Sentinela em Glosas</span>
                  <span class="text-[10px] text-[#6c757d]">Todos os parágrafos e revisão em Libras</span>
                </div>
              </div>
              <span class="text-emerald-700 font-bold text-sm">→</span>
            </button>
          </div>
        </div>
      \`;

      // 1. GERADOR INTERATIVO COM IA ESPECIALIZADO EM LIBRAS
      const temaSent = dadosSent?.titulo || "Estudo de A Sentinela";
      const leituraBiblica = dadosMeio?.secoes?.[0]?.itens?.[1]?.tempo ? dadosMeio?.titulo : "Leitura da semana";

      html += \`
        <div id="gerador-libras-ia" class="bg-white rounded-2xl border border-emerald-200 p-5 mb-6 shadow-2xs space-y-4">
          <div class="flex items-center justify-between border-b border-emerald-100 pb-3">
            <div class="flex items-center gap-2.5">
              <span class="text-lg">✨</span>
              <div>
                <h3 class="text-sm font-bold text-[#212529]">Assistente de Comentários em Libras (Gemini IA)</h3>
                <p class="text-[11px] text-[#6c757d]">Estruture respostas em Glosas (MAIÚSCULAS), expressões corporais/faciais e ordem visual direta.</p>
              </div>
            </div>
            <span class="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
              Gramática Visual
            </span>
          </div>

          <!-- Sugestões Rápidas da Semana -->
          <div>
            <span class="text-[11px] font-bold text-[#6c757d] uppercase tracking-wider block mb-2">Perguntas Rápidas da Semana:</span>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button onclick="prepararPerguntaLibras('sentinela')" class="p-2.5 rounded-xl border border-emerald-100 hover:border-emerald-500 bg-emerald-50/40 hover:bg-emerald-50 text-left transition flex items-center gap-2 text-xs font-semibold text-[#212529]">
                <span class="text-base shrink-0">📖</span>
                <span class="truncate">A Sentinela: "\${temaSent}"</span>
              </button>
              <button onclick="prepararPerguntaLibras('joias')" class="p-2.5 rounded-xl border border-emerald-100 hover:border-emerald-500 bg-emerald-50/40 hover:bg-emerald-50 text-left transition flex items-center gap-2 text-xs font-semibold text-[#212529]">
                <span class="text-base shrink-0">💎</span>
                <span class="truncate">Joias Espirituais da Leitura</span>
              </button>
              <button onclick="prepararPerguntaLibras('livro')" class="p-2.5 rounded-xl border border-emerald-100 hover:border-emerald-500 bg-emerald-50/40 hover:bg-emerald-50 text-left transition flex items-center gap-2 text-xs font-semibold text-[#212529]">
                <span class="text-base shrink-0">🦁</span>
                <span class="truncate">Estudo de Livro (Coragem)</span>
              </button>
            </div>
          </div>

          <!-- Campo de Pergunta Personalizada -->
          <div class="space-y-2">
            <label class="text-xs font-bold text-[#495057] block">Pergunta ou ponto a comentar em Libras:</label>
            <div class="flex flex-col sm:flex-row gap-2">
              <input id="input-pergunta-libras" type="text" placeholder="Ex: O que aprendemos sobre Jeová no parágrafo 3?..." value="Como podemos demonstrar amor leal e perdão sincero na congregação?" class="flex-1 text-xs p-3 rounded-xl border border-[#dee2e6] bg-[#f8f9fa] focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500">
              <button onclick="gerarOrientacaoLibras(this)" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-xs shrink-0">
                <span class="text-amber-300">✦</span> Estruturar em Libras
              </button>
            </div>
          </div>

          <!-- Textarea do Roteiro Gerado -->
          <div class="pt-2">
            <div class="flex items-center justify-between mb-1.5 text-[11px] text-[#6c757d]">
              <span class="font-bold flex items-center gap-1.5 text-emerald-800">
                <span>📝</span> Roteiro em Libras (Salvo Automaticamente):
              </span>
              <button type="button" onclick="copiarTexto('nota-libras-geral', this)" class="px-2 py-0.5 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-semibold transition flex items-center gap-1 shadow-3xs cursor-pointer">
                📋 Copiar Roteiro
              </button>
            </div>
            <textarea id="nota-libras-geral" placeholder="Toque em '✦ Estruturar em Libras' acima para gerar seu roteiro completo com Glosas e Expressões..." oninput="autoSalvarNotaLocal(this.id)" class="w-full text-xs p-3.5 rounded-xl border border-emerald-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-y leading-relaxed font-mono text-[#212529]" rows="6"></textarea>
            <div id="feedback-nota-libras-geral"></div>
          </div>
        </div>
      \`;

      // 2. CARDS DAS PARTES DA SEMANA PREPARADOS PARA LIBRAS
      html += \`
        <div class="mb-6 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-bold text-[#212529] flex items-center gap-2">
              <span>📚</span> Partes da Reunião desta Semana para Libras
            </h3>
            <span class="text-[11px] text-[#6c757d]">Comentários estruturados por parte</span>
          </div>

          <!-- Card: A Sentinela -->
          <div class="bg-white rounded-2xl border border-[#dee2e6] p-5 shadow-2xs space-y-3">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#dee2e6] pb-3">
              <div class="flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-lg bg-[#4a3b69] text-white flex items-center justify-center font-bold text-xs shrink-0">
                  📖
                </span>
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-[#4a3b69] bg-purple-50 px-2 py-0.5 rounded-md">
                    Estudo de A Sentinela
                  </span>
                  <h4 class="text-xs sm:text-sm font-bold text-[#212529] mt-0.5">
                    \${temaSent}
                  </h4>
                </div>
              </div>
              <div class="flex items-center gap-1.5 flex-wrap">
                <button onclick="gerarOrientacaoLibras(this, 'Como responder ao tema principal do estudo de A Sentinela: \${temaSent}?', 'nota-libras-sentinela')" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-2xs">
                  <span class="text-amber-300">✦</span> Orientar em Libras
                </button>
                <button onclick="gerarOrientacaoLibras(this, 'Forneça apenas a sequência de GLOSAS em ordem direta para comentar o tema de A Sentinela: \${temaSent}', 'nota-libras-sentinela', 'glosas_only')" class="px-2.5 py-1.5 rounded-lg bg-[#f8f9fa] border border-[#dee2e6] hover:border-emerald-600 text-[#495057] hover:text-emerald-700 text-xs font-medium transition" title="Apenas sequência de sinais em maiúsculas">
                  🤟 Só Glosas
                </button>
              </div>
            </div>
            <div class="flex items-center justify-between mb-1 text-[11px] text-[#6c757d]">
              <span class="font-bold">📝 Roteiro em Libras:</span>
              <button type="button" onclick="copiarTexto('nota-libras-sentinela', this)" class="px-2 py-0.5 rounded bg-emerald-50/70 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-semibold transition flex items-center gap-1 shadow-3xs cursor-pointer">
                📋 Copiar
              </button>
            </div>
            <textarea id="nota-libras-sentinela" placeholder="Anotações e roteiro do comentário de A Sentinela em Libras..." oninput="autoSalvarNotaLocal(this.id)" class="w-full text-xs p-3 rounded-xl border border-[#dee2e6] bg-[#f8f9fa] focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-y leading-relaxed font-mono" rows="3"></textarea>
            <div id="feedback-nota-libras-sentinela"></div>
          </div>

          <!-- Card: Joias Espirituais -->
          <div class="bg-white rounded-2xl border border-[#dee2e6] p-5 shadow-2xs space-y-3">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#dee2e6] pb-3">
              <div class="flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                  💎
                </span>
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md">
                    Tesouros da Palavra de Deus
                  </span>
                  <h4 class="text-xs sm:text-sm font-bold text-[#212529] mt-0.5">
                    Joias Espirituais da Leitura da Bíblia
                  </h4>
                </div>
              </div>
              <div class="flex items-center gap-1.5 flex-wrap">
                <button onclick="gerarOrientacaoLibras(this, 'Identifique uma joia espiritual da leitura bíblica desta semana que mostre uma qualidade linda de Jeová e estruture o comentário em Libras com Glosas e expressão facial.', 'nota-libras-joias')" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-2xs">
                  <span class="text-amber-300">✦</span> Orientar em Libras
                </button>
              </div>
            </div>
            <div class="flex items-center justify-between mb-1 text-[11px] text-[#6c757d]">
              <span class="font-bold">📝 Roteiro em Libras:</span>
              <button type="button" onclick="copiarTexto('nota-libras-joias', this)" class="px-2 py-0.5 rounded bg-emerald-50/70 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-semibold transition flex items-center gap-1 shadow-3xs cursor-pointer">
                📋 Copiar
              </button>
            </div>
            <textarea id="nota-libras-joias" placeholder="Roteiro em Libras sobre as Joias Espirituais da semana..." oninput="autoSalvarNotaLocal(this.id)" class="w-full text-xs p-3 rounded-xl border border-[#dee2e6] bg-[#f8f9fa] focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-y leading-relaxed font-mono" rows="3"></textarea>
            <div id="feedback-nota-libras-joias"></div>
          </div>

          <!-- Card: Estudo de Livro -->
          <div class="bg-white rounded-2xl border border-[#dee2e6] p-5 shadow-2xs space-y-3">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#dee2e6] pb-3">
              <div class="flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-lg bg-[#9e2a2b] text-white flex items-center justify-center font-bold text-xs shrink-0">
                  🦁
                </span>
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-[#9e2a2b] bg-rose-50 px-2 py-0.5 rounded-md">
                    Nossa Vida Cristã • Estudo de Livro
                  </span>
                  <h4 class="text-xs sm:text-sm font-bold text-[#212529] mt-0.5">
                    Livro: "Seja Corajoso e Forte"
                  </h4>
                </div>
              </div>
              <div class="flex items-center gap-1.5 flex-wrap">
                <button onclick="gerarOrientacaoLibras(this, 'Como responder no Estudo de Livro de Congregação mostrando coragem e confiança em Jeová na prática? Formate em Libras com Glosas.', 'nota-libras-livro')" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-2xs">
                  <span class="text-amber-300">✦</span> Orientar em Libras
                </button>
              </div>
            </div>
            <div class="flex items-center justify-between mb-1 text-[11px] text-[#6c757d]">
              <span class="font-bold">📝 Roteiro em Libras:</span>
              <button type="button" onclick="copiarTexto('nota-libras-livro', this)" class="px-2 py-0.5 rounded bg-emerald-50/70 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-semibold transition flex items-center gap-1 shadow-3xs cursor-pointer">
                📋 Copiar
              </button>
            </div>
            <textarea id="nota-libras-livro" placeholder="Roteiro em Libras para o Estudo de Livro de Congregação..." oninput="autoSalvarNotaLocal(this.id)" class="w-full text-xs p-3 rounded-xl border border-[#dee2e6] bg-[#f8f9fa] focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-y leading-relaxed font-mono" rows="3"></textarea>
            <div id="feedback-nota-libras-livro"></div>
          </div>
        </div>
      \`;

      // 3. GUIA VISUAL & MINI-GLOSSÁRIO DE SINAIS TEOCRÁTICOS FREQUENTES
      html += \`
        <div id="guia-sinais-teocraticos" class="bg-white rounded-2xl border border-emerald-200 p-5 mb-8 shadow-2xs space-y-4">
          <div class="flex items-center justify-between border-b border-emerald-100 pb-3">
            <div class="flex items-center gap-2">
              <span class="text-lg">🤟</span>
              <h3 class="text-sm font-bold text-[#212529]">Guia Rápido de Sinais Teocráticos em Libras</h3>
            </div>
            <span class="text-[11px] text-[#6c757d]">Convenções e Classificadores</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <!-- JEOVÁ -->
            <div class="p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-1">
              <div class="flex items-center justify-between">
                <span class="font-bold text-xs text-emerald-900">JEOVÁ</span>
                <span class="text-[10px] font-bold text-emerald-700 bg-white px-1.5 py-0.2 rounded border border-emerald-200">Deus</span>
              </div>
              <p class="text-[11px] text-[#495057] leading-relaxed">
                Mão com configuração em 'J' subindo em direção ao alto com expressão respeitosa e reverente.
              </p>
            </div>

            <!-- JESUS -->
            <div class="p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-1">
              <div class="flex items-center justify-between">
                <span class="font-bold text-xs text-emerald-900">JESUS CRISTO</span>
                <span class="text-[10px] font-bold text-emerald-700 bg-white px-1.5 py-0.2 rounded border border-emerald-200">Rei</span>
              </div>
              <p class="text-[11px] text-[#495057] leading-relaxed">
                Toque do dedo médio na palma de cada mão alternadamente, relembrando os cravos na estaca de tortura.
              </p>
            </div>

            <!-- BÍBLIA -->
            <div class="p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-1">
              <div class="flex items-center justify-between">
                <span class="font-bold text-xs text-emerald-900">BÍBLIA</span>
                <span class="text-[10px] font-bold text-emerald-700 bg-white px-1.5 py-0.2 rounded border border-emerald-200">Palavra</span>
              </div>
              <p class="text-[11px] text-[#495057] leading-relaxed">
                Sinal composto: sinal de <em>LIVRO</em> seguido do sinal de <em>DEUS / SAGRADO</em>.
              </p>
            </div>

            <!-- ORAÇÃO -->
            <div class="p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-1">
              <div class="flex items-center justify-between">
                <span class="font-bold text-xs text-emerald-900">ORAÇÃO</span>
                <span class="text-[10px] font-bold text-emerald-700 bg-white px-1.5 py-0.2 rounded border border-emerald-200">Adoração</span>
              </div>
              <p class="text-[11px] text-[#495057] leading-relaxed">
                Mãos postas com palmas unidas à frente do peito, cabeça levemente inclinada e olhos respeitosos.
              </p>
            </div>

            <!-- AMOR LEAL -->
            <div class="p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-1">
              <div class="flex items-center justify-between">
                <span class="font-bold text-xs text-emerald-900">AMOR LEAL</span>
                <span class="text-[10px] font-bold text-emerald-700 bg-white px-1.5 py-0.2 rounded border border-emerald-200">Qualidade</span>
              </div>
              <p class="text-[11px] text-[#495057] leading-relaxed">
                Sinal de <em>AMOR</em> no peito + mão firme em movimento constante para frente (firme, nunca acaba).
              </p>
            </div>

            <!-- RESGATE -->
            <div class="p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-1">
              <div class="flex items-center justify-between">
                <span class="font-bold text-xs text-emerald-900">RESGATE</span>
                <span class="text-[10px] font-bold text-emerald-700 bg-white px-1.5 py-0.2 rounded border border-emerald-200">Doutrina</span>
              </div>
              <p class="text-[11px] text-[#495057] leading-relaxed">
                Sinal de <em>LIVRE / SALVAR</em> ou movimento de troca/pagamento em favor de libertação.
              </p>
            </div>

            <!-- FÉ -->
            <div class="p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-1">
              <div class="flex items-center justify-between">
                <span class="font-bold text-xs text-emerald-900">FÉ</span>
                <span class="text-[10px] font-bold text-emerald-700 bg-white px-1.5 py-0.2 rounded border border-emerald-200">Certeza</span>
              </div>
              <p class="text-[11px] text-[#495057] leading-relaxed">
                Dedo indicador toca a têmpora (mente) e desce com firmeza e confiança sobre a palma da outra mão.
              </p>
            </div>

            <!-- CONGREGAÇÃO -->
            <div class="p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-1">
              <div class="flex items-center justify-between">
                <span class="font-bold text-xs text-emerald-900">CONGREGAÇÃO</span>
                <span class="text-[10px] font-bold text-emerald-700 bg-white px-1.5 py-0.2 rounded border border-emerald-200">Irmãos</span>
              </div>
              <p class="text-[11px] text-[#495057] leading-relaxed">
                Sinal de <em>GRUPO / FAMÍLIA</em> unindo as mãos em círculo à frente do corpo + sinal de reunião.
              </p>
            </div>
          </div>

          <!-- Dicas Gramaticais de Libras -->
          <div class="bg-emerald-50/80 rounded-xl p-3.5 border border-emerald-200/70 text-xs text-emerald-900 space-y-1.5">
            <span class="font-bold block flex items-center gap-1.5">
              <span>💡</span> Dicas Práticas para Comentar no Salão do Reino em Libras:
            </span>
            <ul class="list-disc list-inside space-y-1 text-[11px] text-emerald-800">
              <li><strong>Ordem Visual Tópico-Comentário:</strong> Comece pelo contexto/tema e depois faça o comentário (ex: <em>BÍBLIA ENSINAR // NÓS AMOR MOSTRAR COMO?</em>).</li>
              <li><strong>Elimine Artigos e Preposições:</strong> Não é necessário fazer sinais para "de", "para", "o", "a". A concordância é feita no espaço.</li>
              <li><strong>Expressões Faciais Não Manuais (MNM):</strong> Sobrancelhas franzidas para perguntas com pronomes (<em>QUEM? ONDE? COMO?</em>) e sobrancelhas levantadas para perguntas de sim/não.</li>
            </ul>
          </div>
        </div>
      \`;

      leitor.innerHTML = html;
      atualizarUIModoLibras();
    }

    // Prepara a pergunta no input principal de Libras
    function prepararPerguntaLibras(tipo) {
      const dadosMeio = bancoSemanasJW[semanaAtiva]?.meioSemana;
      const dadosSent = bancoSemanasJW[semanaAtiva]?.fimSemana;
      const inp = document.getElementById('input-pergunta-libras');
      if (!inp) return;

      if (tipo === 'sentinela') {
        const tema = dadosSent?.titulo || "A Sentinela";
        inp.value = \`Como podemos responder com base no tema do estudo de A Sentinela: "\${tema}"?\`;
      } else if (tipo === 'joias') {
        inp.value = \`Que joia espiritual da leitura da Bíblia desta semana podemos comentar e como aplicar?\`;
      } else if (tipo === 'livro') {
        inp.value = \`No estudo de livro (Seja Corajoso), qual lição prática de fé e coragem podemos destacar?\`;
      }

      inp.focus();
      inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // Chama o Gemini para formular a resposta em Libras com Glosas e Expressões
    async function gerarOrientacaoLibras(btn, perguntaCustom = null, targetId = 'nota-libras-geral', modoSub = null) {
      const inp = document.getElementById('input-pergunta-libras');
      const pergunta = perguntaCustom || (inp ? inp.value.trim() : "");
      if (!pergunta) {
        alert("Por favor, digite uma pergunta ou escolha uma parte da reunião para estruturar em Libras.");
        if (inp) inp.focus();
        return;
      }

      const dadosSent = bancoSemanasJW[semanaAtiva]?.fimSemana;
      const dadosMeio = bancoSemanasJW[semanaAtiva]?.meioSemana;
      const contexto = \`Semana: \${semanaAtiva} | A Sentinela: "\${dadosSent?.titulo || ''}" | Meio de Semana: "\${dadosMeio?.titulo || ''}"\`;

      let promptIA = "";
      if (modoSub === 'glosas_only') {
        promptIA = \`Para a pergunta: "\${pergunta}", forneça EXCLUSIVAMENTE a sequência direta de GLOSAS em letras MAIÚSCULAS na gramática de Libras (sem preposições orais), com a tradução equivalente em português abaixo.\`;
      } else {
        promptIA = \`Resuma a resposta para o comentário da reunião congregacional baseado na pergunta: "\${pergunta}" diretamente no modo GLOSAS.\\n\\n\` +
          \`Estrutura obrigatória (curta e resumida para 20-35s):\\n\` +
          \`1. 🤟 GLOSAS (RESUMO DO COMENTÁRIO): 2 a 3 linhas em MAIÚSCULAS, sem artigos ou preposições, na ordem visual (Tópico-Comentário).\\n\` +
          \`2. 😊 MNM (EXPRESSÃO): 1 linha rápida com expressão facial e direção.\\n\` +
          \`3. 📝 RESUMO EM PORTUGUÊS: 1 frase curta para conferência.\`;
      }

      await responderComIA(promptIA, contexto, targetId, btn, 'libras');
    }


    // Recupera notas salvas do perfil ativo (respeitando seletor Adulto x Criança)
    async function carregarNotasSalvas() {
      const perfil = obterPerfilAtivo();
      const modoPerfil = obterModoPerfil();
      const itemKey = modoPerfil === 'crianca' ? 'todas_crianca' : 'todas';
      const localKey = modoPerfil === 'crianca'
        ? \`jw_notas_\${perfil.id}_crianca_\${semanaAtiva}_\${modoAtual}\`
        : \`jw_notas_\${perfil.id}_\${semanaAtiva}_\${modoAtual}\`;

      // Limpa os textareas antes de carregar nova semana ou novo perfil
      document.querySelectorAll('textarea').forEach(t => {
        t.value = '';
        t.style.height = 'auto';
      });

      let carregou = false;

      // Se estiver logado, tenta recuperar do Supabase
      if (perfil.isLoggedIn) {
        try {
          const authToken = perfil.token ? ('Bearer ' + perfil.token) : ('Bearer ' + SUPABASE_CONFIG.key);
          const res = await fetch(
            \`\${SUPABASE_CONFIG.url}/rest/v1/user_notes?user_id=eq.\${encodeURIComponent(perfil.id)}&year=eq.2026&week_number=eq.\${semanaAtiva}&meeting_type=eq.\${modoAtual}&item_key=eq.\${itemKey}&select=*&order=updated_at.desc\`,
            {
              headers: {
                'apikey': SUPABASE_CONFIG.key,
                'Authorization': authToken
              }
            }
          );

          if (res.ok) {
            const rows = await res.json();
            if (rows && rows.length > 0 && rows[0].note_text) {
              const notas = JSON.parse(rows[0].note_text);
              Object.entries(notas).forEach(([id, texto]) => {
                const el = document.getElementById(id);
                if (el) {
                  el.value = texto;
                  el.style.height = 'auto';
                  el.style.height = Math.max(60, el.scrollHeight + 8) + 'px';
                }
              });
              carregou = true;
            }
          }
        } catch (e) {}
      }

      // Fallback: localStorage isolado por perfil e modo (Adulto / Criança)
      if (!carregou) {
        const local = localStorage.getItem(localKey);
        if (local) {
          const notas = JSON.parse(local);
          Object.entries(notas).forEach(([id, texto]) => {
            const el = document.getElementById(id);
            if (el) {
              el.value = texto;
              el.style.height = 'auto';
              el.style.height = Math.max(60, el.scrollHeight + 8) + 'px';
            }
          });
        }
      }
    }

    // MODAL DE CONFIGURAÇÕES
    function abrirModalConfig() {
      document.getElementById('cfg-gemini-key').value = localStorage.getItem('gemini_api_key') || GEMINI_DEFAULT_KEY;
      document.getElementById('cfg-supa-url').value = localStorage.getItem('supabase_url') || SUPABASE_CONFIG.url;
      document.getElementById('cfg-supa-key').value = localStorage.getItem('supabase_key') || SUPABASE_CONFIG.key;
      document.getElementById('modal-config').classList.remove('hidden');
    }

    function fecharModalConfig() {
      document.getElementById('modal-config').classList.add('hidden');
    }

    function salvarConfiguracoes() {
      const gKey = document.getElementById('cfg-gemini-key').value.trim();
      const sUrl = document.getElementById('cfg-supa-url').value.trim();
      const sKey = document.getElementById('cfg-supa-key').value.trim();

      if (gKey) localStorage.setItem('gemini_api_key', gKey);
      if (sUrl) {
        localStorage.setItem('supabase_url', sUrl);
        SUPABASE_CONFIG.url = sUrl;
      }
      if (sKey) {
        localStorage.setItem('supabase_key', sKey);
        SUPABASE_CONFIG.key = sKey;
      }

      fecharModalConfig();
      alert('✅ Configurações salvas com sucesso!');
    }

    async function testarConexoes() {
      const msgBox = document.getElementById('msg-teste-conexao');
      msgBox.className = "p-2.5 rounded-lg text-xs bg-blue-50 text-blue-800 border border-blue-200 block";
      msgBox.innerText = "Testando conexões com Supabase e Google Gemini...";

      const gKey = document.getElementById('cfg-gemini-key').value.trim() || GEMINI_DEFAULT_KEY;
      const sUrl = document.getElementById('cfg-supa-url').value.trim() || SUPABASE_CONFIG.url;
      const sKey = document.getElementById('cfg-supa-key').value.trim() || SUPABASE_CONFIG.key;

      let supaOk = false;
      let geminiOk = false;

      // 1. Testa Supabase
      try {
        const res = await fetch(\`\${sUrl}/rest/v1/meetings_cache?select=count\`, {
          headers: { 'apikey': sKey, 'Authorization': \`Bearer \${sKey}\` }
        });
        if (res.ok) supaOk = true;
      } catch (e) {}

      // 2. Testa Gemini
      try {
        const res = await fetch(\`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=\${gKey}\`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: 'Ola' }] }] })
        });
        if (res.ok) geminiOk = true;
      } catch (e) {}

      if (supaOk && geminiOk) {
        msgBox.className = "p-2.5 rounded-lg text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 block";
        msgBox.innerText = "✅ Tudo 100%! Supabase Nuvem e Google Gemini 3.5 Flash conectados com sucesso.";
      } else {
        msgBox.className = "p-2.5 rounded-lg text-xs bg-amber-50 text-amber-800 border border-amber-200 block";
        msgBox.innerText = \`Aviso: Supabase \${supaOk ? 'OK ✅' : 'Falha ❌'} | Gemini \${geminiOk ? 'OK ✅' : 'Falha ❌'}\`;
      }
    }

    // MODAL DE IMAGEM (LIGHTBOX)
    function abrirImagemModal(src, caption) {
      document.getElementById('img-modal-src').src = src;
      document.getElementById('img-modal-caption').innerText = caption || '';
      document.getElementById('modal-imagem').classList.remove('hidden');
    }

    function fecharImagemModal() {
      document.getElementById('modal-imagem').classList.add('hidden');
    }

    // REGISTRO DE PWA (SERVICE WORKER) COM ATUALIZAÇÃO AUTOMÁTICA
    function registrarServiceWorker() {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js').then((registration) => {
          console.log('✅ ServiceWorker do JW Study registrado para uso offline.');
          // Checa imediatamente se há nova versão no servidor
          registration.update().catch(() => {});

          // Monitora se há nova versão sendo instalada
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  exibirAvisoAtualizacao();
                }
              });
            }
          });
        }).catch(err => {
          console.log('SW registration note:', err);
        });

        // Recarrega automaticamente quando o ServiceWorker assumir controle com versão nova
        let refreshing = false;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (!refreshing) {
            refreshing = true;
            window.location.reload();
          }
        });
      }
    }

    function exibirAvisoAtualizacao() {
      if (document.getElementById('toast-atualizacao')) return;
      const toast = document.createElement('div');
      toast.id = 'toast-atualizacao';
      toast.className = 'fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 z-50 bg-[#4a3b69] text-white p-3.5 rounded-xl shadow-2xl flex items-center justify-between gap-3 border border-white/20 animate-bounce';
      toast.innerHTML = \`
        <div class="flex items-center gap-2 text-xs">
          <span class="text-base">🚀</span>
          <span><strong>Nova versão pronta!</strong> Toque para atualizar.</span>
        </div>
        <button onclick="forcarAtualizacaoApp()" class="px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-[#4a3b69] font-bold text-xs rounded-lg shadow-xs shrink-0">
          Atualizar
        </button>
      \`;
      document.body.appendChild(toast);
    }

    async function forcarAtualizacaoApp() {
      try {
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          for (const r of regs) await r.unregister();
        }
        if ('caches' in window) {
          const keys = await caches.keys();
          for (const k of keys) await caches.delete(k);
        }
      } catch (e) {}
      window.location.reload(true);
    }
  </script>
</body>
</html>`;

fs.writeFileSync('./index.html', htmlTemplate, 'utf8');
console.log('✅ index.html gerado com roteiro padrão JW Library!');

const artifactPath = path.resolve('C:/Users/lafai/.gemini/antigravity/brain/d4fc619c-9d66-4a9c-b20b-705733b77051/reuniao_prototipo.html');
fs.writeFileSync(artifactPath, htmlTemplate, 'utf8');
console.log('✅ Artefato reuniao_prototipo.html atualizado!');
