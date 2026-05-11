import { Hono } from 'hono'
import { renderer } from './renderer'

const app = new Hono()

app.use(renderer)

app.get('/', (c) => {
  return c.render(
    <>
      {/* ============ HEADER ============ */}
      <header class="site-header" id="site-header">
        <div class="header-inner">
          <a href="#" class="logo">
            <span class="logo-mark"><i class="fa-solid fa-bolt"></i></span>
            <span>Vibecodes</span>
          </a>

          <nav class="nav-links" aria-label="Navegação principal">
            <a href="#vibecodes" class="nav-link">Plataforma</a>
            <a href="#pricing" class="nav-link">Preços</a>
            <a href="#testimonials" class="nav-link">Depoimentos</a>
            <a href="#faq" class="nav-link">FAQ</a>
          </nav>

          <div class="header-actions">
            <div class="theme-toggle" role="group" aria-label="Trocar tema">
              <button type="button" data-theme="light" aria-label="Tema claro"><i class="fa-solid fa-sun"></i></button>
              <button type="button" data-theme="dark" class="active" aria-label="Tema escuro"><i class="fa-solid fa-moon"></i></button>
              <button type="button" data-theme="system" aria-label="Tema do sistema"><i class="fa-solid fa-desktop"></i></button>
            </div>
            <a href="#" class="btn btn-ghost">Entrar</a>
            <a href="#pricing" class="btn btn-primary">Adquirir a plataforma</a>
          </div>
        </div>
      </header>

      {/* ============ HERO ============ */}
      <section class="hero" id="hero">
        <div class="hero-spotlight"></div>
        <div class="hero-grid-bg"></div>
        <div class="hero-dots" id="hero-dots"></div>

        <div class="hero-content">
          <div class="hero-badge reveal">
            <span class="pulse-dot"></span>
            <span>Nova versão · Plataforma All in One para Vibecoders</span>
          </div>

          <h1 class="hero-title reveal">
            O lugar onde o dono de SaaS alcança<br />
            <span class="word-gradient">Velocidade</span>
          </h1>

          <p class="hero-subtitle reveal">
            Um ecossistema para elevar design, copy, repertório, performance,
            segurança e arquitetura do seu SaaS sem depender de tentativa
            e erro em cada etapa.
          </p>

          <div class="hero-ctas reveal">
            <a href="#pricing" class="btn btn-primary btn-lg">
              Adquirir a plataforma <i class="fa-solid fa-arrow-right"></i>
            </a>
            <a href="#vibecodes" class="btn btn-ghost btn-lg">
              <i class="fa-solid fa-play"></i> Ver demonstração
            </a>
          </div>

          <div class="hero-trust reveal">
            <div class="avatar-stack">
              <span class="avatar">JS</span>
              <span class="avatar" style="background: linear-gradient(135deg,#c084fc,#8b5cf6)">RM</span>
              <span class="avatar" style="background: linear-gradient(135deg,#7e22ce,#a855f7)">AL</span>
              <span class="avatar" style="background: linear-gradient(135deg,#6b21a8,#c084fc)">+</span>
            </div>
            <span>+2.300 vibecoders evoluindo agora mesmo</span>
          </div>
        </div>
      </section>

      {/* ============ ESSE É VOCÊ ============ */}
      <section class="section you-section">
        <div class="section-header reveal">
          <div class="section-eyebrow">O Problema</div>
          <h2 class="section-title">Esse é você...</h2>
          <p class="section-subtitle">Não acha nada que favoreça você, um vibecoder.</p>
        </div>

        <div class="you-cards">
          <div class="pain-card reveal">
            <div class="icon"><i class="fa-solid fa-puzzle-piece"></i></div>
            <h3>Ferramentas fragmentadas</h3>
            <p>Você usa 7 plataformas diferentes para resolver problemas que deveriam ser tratados em conjunto.</p>
          </div>
          <div class="pain-card reveal">
            <div class="icon"><i class="fa-solid fa-clock-rotate-left"></i></div>
            <h3>Tentativa e erro caro</h3>
            <p>Cada decisão técnica vira semanas perdidas testando referências sem direção clara.</p>
          </div>
          <div class="pain-card reveal">
            <div class="icon"><i class="fa-solid fa-magnifying-glass-chart"></i></div>
            <h3>Falta de repertório</h3>
            <p>Você sabe que existem padrões melhores, mas não sabe onde encontrar e como aplicar.</p>
          </div>
        </div>
      </section>

      {/* ============ CENTRALIZAÇÃO ============ */}
      <section class="section" style="text-align: center; padding-top: 60px;">
        <div class="section-header reveal">
          <div class="section-eyebrow">A Solução</div>
          <h2 class="section-title">
            Por isso decidimos centralizar tudo<br />
            <span class="gradient-text">em um único lugar.</span>
          </h2>
          <p class="section-subtitle">Vibecodes, The All in One.</p>
        </div>
      </section>

      {/* ============ VIBECODES (BENTO GRID) ============ */}
      <section class="section" id="vibecodes">
        <div class="section-header reveal">
          <div class="section-eyebrow">VibeCodes</div>
          <h2 class="section-title">
            Efeitos <span class="gradient-text">CTRL C e CTRL V</span> para
            seu lead parar e pensar: isso foi feito com vibecoding?
          </h2>
          <p class="section-subtitle">
            Encontre em um único lugar códigos profissionais dos melhores
            WebDesigners do mundo, avaliados no Awwwards, trazendo efeitos
            fora da caixa para impressionar seus leads.
          </p>
        </div>

        <div class="bento-grid">
          {[
            { type: 'Feat', title: 'Card com borda mágica e rotativa', id: '#1042', author: 'frontend_ninja', time: '2 minutes ago' },
            { type: 'Novo snippet', title: 'Botão com efeito Glitch', id: '#1041', author: 'vibecoder99', time: '1 hour ago' },
            { type: 'Feat', title: 'Fundo animado com partículas', id: '#1038', author: 'ui_wizard', time: '5 hours ago' },
            { type: 'Adicionado', title: 'Texto com gradiente neon', id: '#1035', author: 'ctrl_c_ctrl_v', time: '1 day ago' },
            { type: 'Fix', title: 'Responsividade do modal glassmorphism', id: '#1022', author: 'bug_hunter', time: '3 days ago' },
            { type: 'Docs', title: 'Guia de como copiar e colar no React', id: '#1011', author: 'the_creator', time: '1 week ago' },
          ].map((item) => (
            <div class="issue-card reveal magic-border">
              <div class="issue-head">
                <span class="issue-status"><i class="fa-solid fa-circle-dot"></i></span>
                <h3><span class="tag" style="color:#c084fc">{item.type}:</span> {item.title}</h3>
              </div>
              <div class="issue-meta">
                <span class="tag">{item.id}</span>
                <span>opened {item.time} by</span>
                <span class="tag">{item.author}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ VIBESECURITY ============ */}
      <section class="section">
        <div class="feature-row">
          <div class="feature-text reveal">
            <div class="eyebrow">VibeSecurity</div>
            <h2>Seu SaaS tem brechas que você pode não saber, encontramos elas antes do invasor.</h2>
            <p>
              Audite autenticação, permissões, exposições sensíveis e falhas de
              implementação com uma IA que encontra riscos reais e sugere
              correções objetivas para a sua aplicação web.
            </p>
            <a href="#pricing" class="btn btn-ghost">Explorar VibeSecurity <i class="fa-solid fa-arrow-right"></i></a>
          </div>
          <div class="feature-visual reveal">
            <div class="security-visual">
              <div class="security-shield"><i class="fa-solid fa-shield-halved"></i></div>
              <div class="compiling-text">Compilando</div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ VIBEBLUEPRINT ============ */}
      <section class="section">
        <div class="feature-row reverse">
          <div class="feature-text reveal">
            <div class="eyebrow">VibeBluePrint</div>
            <h2>Assistente que te auxilia na infraestrutura do seu Software</h2>
            <p>
              Saia da ideia solta e receba estrutura de páginas, banco, stack,
              fluxo e roadmap técnico para construir um SaaS com base sólida e
              mais chance de escalar sem retrabalho.
            </p>
            <a href="#pricing" class="btn btn-ghost">Ver Blueprints <i class="fa-solid fa-arrow-right"></i></a>
          </div>
          <div class="feature-visual reveal">
            <div class="blueprint-visual">
              <div class="blueprint-cell"><i class="fa-solid fa-server"></i></div>
              <div class="blueprint-cell active"><i class="fa-solid fa-database"></i></div>
              <div class="blueprint-cell"><i class="fa-solid fa-cloud"></i></div>
              <div class="blueprint-cell active"><i class="fa-solid fa-route"></i></div>
              <div class="blueprint-cell"><i class="fa-solid fa-code-branch"></i></div>
              <div class="blueprint-cell active"><i class="fa-solid fa-key"></i></div>
              <div class="blueprint-cell"><i class="fa-solid fa-microchip"></i></div>
              <div class="blueprint-cell"><i class="fa-solid fa-sitemap"></i></div>
              <div class="blueprint-cell active"><i class="fa-solid fa-layer-group"></i></div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ VIBECOPY ============ */}
      <section class="section">
        <div class="feature-row">
          <div class="feature-text reveal">
            <div class="eyebrow">VibeCopy</div>
            <h2>80 Copywriters em 1 IA para melhorar a oferta do seu SaaS</h2>
            <p>
              Reescreva headline, subtítulo, CTA e oferta com foco em clareza,
              desejo e conversão. Ideal para quem precisa melhorar landing page,
              páginas de produto e comunicação comercial.
            </p>
            <a href="#pricing" class="btn btn-ghost">Conhecer VibeCopy <i class="fa-solid fa-arrow-right"></i></a>
          </div>
          <div class="feature-visual reveal">
            <div class="copy-visual">
              <div class="chat-bubble user">
                Calma aí, vou trazer a copy da página e quero que você use todo seu conhecimento de + de 100 copywriters para melhorá-la!
              </div>
              <div class="chat-bubble bot">
                <strong style="color:#c084fc">VibeCopy:</strong> Perfeito! Vou aplicar os princípios de Cialdini, Halbert e Ogilvy. Sua nova headline tem 3x mais força emocional.
              </div>
              <div class="chat-bubble user">
                Aplica também a regra de clareza acima de criatividade.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ VIBESPEED ============ */}
      <section class="section">
        <div class="feature-row reverse">
          <div class="feature-text reveal">
            <div class="eyebrow">VibeSpeed</div>
            <h2>IA para auxiliar na performance e experiência do seu usuário</h2>
            <p>
              Descubra o que está deixando seu site lento e melhore carregamento,
              scripts, renderização e experiência de uso com orientações práticas
              para performance de frontend.
            </p>
            <a href="#pricing" class="btn btn-ghost">Acelerar meu SaaS <i class="fa-solid fa-arrow-right"></i></a>
          </div>
          <div class="feature-visual reveal">
            <div class="speed-visual">
              <div class="speed-score" data-target="98">98</div>
              <div class="speed-label">PageSpeed Score</div>
              <div style="display:flex; gap:16px; margin-top:16px;">
                <div style="text-align:center">
                  <div style="color:#c084fc; font-weight:700; font-size:20px">0.8s</div>
                  <div style="color:#71717a; font-size:11px">LCP</div>
                </div>
                <div style="text-align:center">
                  <div style="color:#c084fc; font-weight:700; font-size:20px">0.02</div>
                  <div style="color:#71717a; font-size:11px">CLS</div>
                </div>
                <div style="text-align:center">
                  <div style="color:#c084fc; font-weight:700; font-size:20px">12ms</div>
                  <div style="color:#71717a; font-size:11px">FID</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ VIBEDESIGN ============ */}
      <section class="section">
        <div class="feature-row">
          <div class="feature-text reveal">
            <div class="eyebrow">VibeDesign</div>
            <h2>Agente extrator de Design Systems para o seu Software</h2>
            <p>
              Chega de olhar para uma referência bonita sem saber como chegar lá.
              O VibeDesign extrai o DNA visual de qualquer interface e transforma
              em instruções claras para você aplicar no seu SaaS com confiança e
              resultado.
            </p>
            <a href="#pricing" class="btn btn-ghost">Extrair Design System <i class="fa-solid fa-arrow-right"></i></a>
          </div>
          <div class="feature-visual reveal">
            <div class="design-visual">
              <div class="swatch-row">
                <div class="swatch s1"></div>
                <div class="swatch s2"></div>
                <div class="swatch s3"></div>
                <div class="swatch s4"></div>
                <div class="swatch s5"></div>
              </div>
              <div class="type-row">
                <span class="sample h1">Headline</span>
                <span>Inter 48/800</span>
              </div>
              <div class="type-row">
                <span class="sample h2">Subtitle</span>
                <span>Inter 24/600</span>
              </div>
              <div class="type-row">
                <span class="sample body">Body text content</span>
                <span>Inter 16/400</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ REVOLUÇÃO ============ */}
      <section class="section" style="text-align:center">
        <div class="section-header reveal">
          <h2 class="section-title">
            Estamos revolucionando o mercado<br />
            de <span class="gradient-text">Vibecoding.</span>
          </h2>
          <p class="section-subtitle">
            Mais do que apenas uma ferramenta, oferecemos o ecossistema ideal
            para o seu crescimento contínuo.
          </p>
        </div>

        {/* Logos infinite scroll */}
        <div class="logos-strip">
          <div class="logos-track">
            {[
              ['fa-cube', 'NextWave'], ['fa-bolt', 'FlashSaaS'], ['fa-rocket', 'LaunchPad'],
              ['fa-diamond', 'GemUI'], ['fa-feather', 'PlumeApp'], ['fa-fire', 'BlazeIO'],
              ['fa-cube', 'NextWave'], ['fa-bolt', 'FlashSaaS'], ['fa-rocket', 'LaunchPad'],
              ['fa-diamond', 'GemUI'], ['fa-feather', 'PlumeApp'], ['fa-fire', 'BlazeIO'],
            ].map(([icon, name]) => (
              <div class="logo-item">
                <i class={`fa-solid ${icon}`}></i>
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PRICING ============ */}
      <section class="section" id="pricing">
        <div class="section-header reveal">
          <div class="section-eyebrow">Pricing</div>
          <h2 class="section-title">Escolha o seu <span class="gradient-text">plano ideal.</span></h2>
          <p class="section-subtitle">
            Planos para acelerar sua evolução com VibeDesign, VibeCopy, VibeCodes,
            VibeSpeed, VibeSecurity e VibeBlueprint aplicados ao seu produto.
          </p>
        </div>

        <div class="pricing-grid">
          {/* Mensal */}
          <div class="price-card reveal">
            <h3>Acesso Mensal</h3>
            <div class="price-amount">R$ 67,90 <small>/mês</small></div>
            <div class="price-note">Sem fidelidade. Cancele quando quiser.</div>
            <ul class="price-features">
              <li><i class="fa-solid fa-check"></i> VibeDesign</li>
              <li><i class="fa-solid fa-check"></i> VibeCopy</li>
              <li><i class="fa-solid fa-check"></i> VibeCodes</li>
              <li><i class="fa-solid fa-check"></i> VibeSpeed</li>
              <li><i class="fa-solid fa-check"></i> VibeSecurity</li>
              <li><i class="fa-solid fa-check"></i> Novos códigos semanais</li>
              <li><i class="fa-solid fa-check"></i> Aplicação guiada</li>
              <li><i class="fa-solid fa-check"></i> Pedidos de códigos</li>
            </ul>
            <a href="#" class="btn btn-ghost">Garantir acesso mensal</a>
            <div class="price-secure"><i class="fa-solid fa-lock"></i> Pagamento seguro · Acesso imediato</div>
          </div>

          {/* Trimestral (Featured) */}
          <div class="price-card featured reveal">
            <h3>Acesso Trimestral</h3>
            <div class="price-amount">R$ 147 <small>/3 meses</small></div>
            <div class="price-note">Apenas R$ 49/mês · Economize R$ 56,70</div>
            <ul class="price-features">
              <li><i class="fa-solid fa-check"></i> VibeDesign</li>
              <li><i class="fa-solid fa-check"></i> VibeCopy</li>
              <li><i class="fa-solid fa-check"></i> VibeCodes</li>
              <li><i class="fa-solid fa-check"></i> VibeSpeed</li>
              <li><i class="fa-solid fa-check"></i> VibeSecurity</li>
              <li><i class="fa-solid fa-check"></i> Novos códigos semanais</li>
              <li><i class="fa-solid fa-check"></i> Aplicação guiada</li>
              <li><i class="fa-solid fa-check"></i> Pedidos de códigos</li>
              <li><i class="fa-solid fa-check"></i> Acesso trimestral</li>
            </ul>
            <a href="#" class="btn btn-primary">Garantir acesso trimestral</a>
            <div class="price-secure"><i class="fa-solid fa-lock"></i> Pix ou cartão · Acesso imediato</div>
          </div>

          {/* Anual */}
          <div class="price-card reveal">
            <h3>Acesso Anual</h3>
            <div class="price-amount">R$ 497 <small>/ano</small></div>
            <div class="price-note">Apenas R$ 41,42/mês · Economize R$ 317,80/ano</div>
            <ul class="price-features">
              <li><i class="fa-solid fa-check"></i> VibeDesign</li>
              <li><i class="fa-solid fa-check"></i> VibeCopy</li>
              <li><i class="fa-solid fa-check"></i> VibeCodes</li>
              <li><i class="fa-solid fa-check"></i> VibeSpeed</li>
              <li><i class="fa-solid fa-check"></i> VibeSecurity</li>
              <li><i class="fa-solid fa-check"></i> Novos códigos semanais</li>
              <li><i class="fa-solid fa-check"></i> Aplicação guiada</li>
              <li><i class="fa-solid fa-check"></i> Pedidos de códigos</li>
              <li><i class="fa-solid fa-check"></i> Acesso anual</li>
              <li><i class="fa-solid fa-check"></i> Suporte prioritário</li>
            </ul>
            <a href="#" class="btn btn-ghost">Garantir acesso anual</a>
            <div class="price-secure"><i class="fa-solid fa-lock"></i> Pix ou cartão · Acesso imediato</div>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section class="section" id="testimonials">
        <div class="section-header reveal">
          <div class="section-eyebrow">Depoimentos</div>
          <h2 class="section-title">Depoimentos reais de quem <span class="gradient-text">entrou e evoluiu.</span></h2>
          <p class="section-subtitle">
            Quem usa a plataforma não ganha só acesso. Ganha repertório, direção
            e velocidade para construir melhor.
          </p>
        </div>

        <div class="testimonials-grid">
          {[
            { name: 'Lucas Andrade', role: 'Fundador, FinPilot', initials: 'LA', text: 'Em 2 semanas reformulei a landing inteira usando VibeCopy + VibeDesign. Conversão subiu 38%. Não consigo mais trabalhar sem a plataforma.' },
            { name: 'Renata Mello', role: 'Product Designer, Notally', initials: 'RM', text: 'O VibeDesign me deu o repertório que eu não tinha. Hoje construo interfaces com a mesma qualidade dos produtos que admiro no Awwwards.' },
            { name: 'João Silva', role: 'Solo Dev, MicroSaaS BR', initials: 'JS', text: 'O VibeBlueprint resolveu a parte da estrutura que sempre me travava. Em 1 mês entreguei o MVP que antes levava 6.' },
            { name: 'Camila Torres', role: 'CTO, EduFlow', initials: 'CT', text: 'A auditoria do VibeSecurity encontrou 4 brechas que tinham passado em revisão. Vale o ano todo só por isso.' },
            { name: 'Bruno Pacheco', role: 'Indie Hacker', initials: 'BP', text: 'Saí de páginas amadoras pra algo que parece feito por studio. Os snippets do VibeCodes são absurdos.' },
            { name: 'Aline Lima', role: 'Founder, CalmCRM', initials: 'AL', text: 'Performance saltou de 47 pra 96 no PageSpeed seguindo as orientações do VibeSpeed. Bounce caiu pela metade.' },
          ].map((t) => (
            <div class="testimonial-card reveal">
              <p>"{t.text}"</p>
              <div class="testimonial-author">
                <div class="avatar">{t.initials}</div>
                <div class="info">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section class="section" id="faq">
        <div class="section-header reveal">
          <div class="section-eyebrow">Central de Dúvidas</div>
          <h2 class="section-title">Perguntas <span class="gradient-text">Frequentes.</span></h2>
        </div>

        <div class="faq-list">
          {[
            { q: 'Para quem é a plataforma Vibecodes?', a: 'É para fundadores de SaaS, indie hackers, designers, devs e profissionais de produto que querem elevar copy, design, performance, segurança e arquitetura do próprio software sem depender de tentativa e erro.' },
            { q: 'Preciso ter conhecimento técnico avançado?', a: 'Não. A plataforma foi construída para ser aplicável tanto por quem está começando como por times experientes. Cada módulo entrega instruções práticas, prontas para aplicar.' },
            { q: 'Como funciona o acesso?', a: 'Após o pagamento o acesso é liberado imediatamente. Você entra na plataforma e já pode usar todos os módulos contratados, com novos códigos e atualizações semanais.' },
            { q: 'Posso cancelar quando quiser?', a: 'Sim. No plano mensal não há fidelidade — você cancela quando quiser. Nos planos trimestral e anual o valor é pago no ato e mantém o acesso até o fim do período contratado.' },
            { q: 'Quais formas de pagamento são aceitas?', a: 'Aceitamos Pix e cartão de crédito (com parcelamento, quando aplicável). O processamento é seguro e o acesso é liberado de forma imediata.' },
            { q: 'Existe garantia?', a: 'Sim. Você tem 7 dias de garantia incondicional. Se sentir que a plataforma não é para você, basta solicitar reembolso por e-mail.' },
            { q: 'Os códigos do VibeCodes podem ser usados comercialmente?', a: 'Sim. Todos os snippets e componentes liberados na plataforma podem ser aplicados em projetos comerciais sem restrição.' },
          ].map((item) => (
            <details class="faq-item reveal">
              <summary>{item.q}</summary>
              <div class="faq-content">{item.a}</div>
            </details>
          ))}
        </div>
      </section>

      {/* ============ CTA FINAL ============ */}
      <section class="cta-final">
        <div class="content reveal">
          <div class="section-eyebrow">Comece agora</div>
          <h2 class="section-title">
            Pronto para construir seu SaaS com<br />
            <span class="gradient-text">velocidade e direção?</span>
          </h2>
          <p class="section-subtitle" style="margin-bottom: 32px">
            Junte-se a +2.300 vibecoders que já estão evoluindo dentro da plataforma.
          </p>
          <div class="hero-ctas" style="margin-bottom: 0">
            <a href="#pricing" class="btn btn-primary btn-lg">
              Adquirir a plataforma <i class="fa-solid fa-arrow-right"></i>
            </a>
            <a href="#faq" class="btn btn-ghost btn-lg">Tenho dúvidas</a>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer class="site-footer">
        <div class="footer-inner">
          <div class="footer-brand">
            <a href="#" class="logo">
              <span class="logo-mark"><i class="fa-solid fa-bolt"></i></span>
              <span>Vibecodes</span>
            </a>
            <p>O ecossistema all-in-one para donos de SaaS que querem velocidade, repertório e direção em design, copy, código, performance e segurança.</p>
          </div>

          <div class="footer-col">
            <h4>Plataforma</h4>
            <ul>
              <li><a href="#vibecodes">VibeCodes</a></li>
              <li><a href="#">VibeSecurity</a></li>
              <li><a href="#">VibeBluePrint</a></li>
              <li><a href="#">VibeCopy</a></li>
              <li><a href="#">VibeSpeed</a></li>
              <li><a href="#">VibeDesign</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Empresa</h4>
            <ul>
              <li><a href="#pricing">Preços</a></li>
              <li><a href="#testimonials">Depoimentos</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#">Contato</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Termos de uso</a></li>
              <li><a href="#">Política de privacidade</a></li>
              <li><a href="#">Reembolso</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© 2026 Vibecodes. Todos os direitos reservados.</span>
          <div class="socials">
            <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="#" aria-label="X / Twitter"><i class="fa-brands fa-x-twitter"></i></a>
            <a href="#" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
            <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
          </div>
        </div>
      </footer>
    </>
  )
})

export default app
