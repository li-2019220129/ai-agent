import { mountSmartAssistant, registerSmartAssistant } from './lib';

registerSmartAssistant();

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('Demo root #app not found.');
}

app.innerHTML = `
  <div class="demo-page">
    <section class="hero">
      <div class="hero-copy">
        <span class="demo-badge">Host Page Demo</span>
        <h1>可拖拽、多形态、真流式输出的智能助手</h1>
        <p>
          这页宿主页故意保留了非常强的视觉风格，用来验证组件在真实页面里依然能保持独立体验。
          右下角先以悬浮小球出现，点击后进入协作式，再切到沉浸式展开完整对话。
        </p>
      </div>

      <div class="feature-grid">
        <article class="feature-card">
          <strong>01</strong>
          <h2>悬浮小球入口</h2>
          <p>先轻量待命，再按需展开，不打断页面主任务。</p>
        </article>
        <article class="feature-card">
          <strong>02</strong>
          <h2>协作与沉浸双模式</h2>
          <p>边看页面边问，或者全屏深入讲解，两种节奏自由切换。</p>
        </article>
        <article class="feature-card">
          <strong>03</strong>
          <h2>头部可拖动</h2>
          <p>协作式支持直接拖拽浮层位置，适配不同页面布局。</p>
        </article>
      </div>
    </section>

    <section class="showcase">
      <div class="showcase-panel">
        <span class="panel-tag">Embedded Playground</span>
        <h2>这个示例页只负责承载，真正的助手样式完全封装在 Shadow DOM 里。</h2>
        <p>
          你可以把它想象成一个更完整的产品化雏形，而不只是一个普通聊天框。
        </p>
      </div>
      <div id="widget-slot"></div>
    </section>
  </div>
`;

const demoStyle = document.createElement('style');
demoStyle.textContent = `
  :root {
    color-scheme: light;
  }

  body {
    margin: 0;
    min-height: 100vh;
    background:
      radial-gradient(circle at top left, rgba(251, 191, 36, 0.26), transparent 20%),
      radial-gradient(circle at right 20%, rgba(14, 165, 233, 0.16), transparent 24%),
      linear-gradient(135deg, #fff8e8 0%, #f8efe2 42%, #f4f7fb 100%);
    color: #1f2937;
    font-family: "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  }

  body * {
    letter-spacing: 0.01em;
  }

  .demo-page {
    width: min(1180px, calc(100% - 32px));
    margin: 0 auto;
    padding: 40px 0 120px;
  }

  .hero {
    display: grid;
    gap: 28px;
    padding: 28px;
    border: 1px solid rgba(255, 255, 255, 0.6);
    border-radius: 32px;
    background:
      linear-gradient(180deg, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.5)),
      rgba(255, 255, 255, 0.4);
    box-shadow: 0 24px 80px rgba(148, 163, 184, 0.2);
    backdrop-filter: blur(18px);
  }

  .hero-copy {
    display: grid;
    gap: 16px;
    max-width: 760px;
  }

  .hero-copy h1,
  .hero-copy p,
  .showcase-panel h2,
  .showcase-panel p,
  .feature-card h2,
  .feature-card p {
    margin: 0;
  }

  .hero-copy h1 {
    font-size: clamp(40px, 5vw, 72px);
    line-height: 0.98;
    letter-spacing: -0.05em;
    color: #0f172a;
  }

  .hero-copy p,
  .showcase-panel p,
  .feature-card p {
    font-size: 16px;
    line-height: 1.8;
    color: #475569;
  }

  .demo-badge,
  .panel-tag,
  .feature-card strong {
    width: fit-content;
    border-radius: 999px;
    font-weight: 700;
  }

  .demo-badge,
  .panel-tag {
    padding: 8px 14px;
    color: #0c4a6e;
    background: rgba(125, 211, 252, 0.18);
    border: 1px solid rgba(14, 165, 233, 0.16);
  }

  .feature-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }

  .feature-card,
  .showcase-panel {
    display: grid;
    gap: 12px;
    padding: 20px;
    border-radius: 24px;
    background: rgba(255, 255, 255, 0.72);
    border: 1px solid rgba(226, 232, 240, 0.9);
  }

  .feature-card strong {
    padding: 8px 12px;
    color: #7c2d12;
    background: rgba(254, 215, 170, 0.6);
  }

  .feature-card h2,
  .showcase-panel h2 {
    font-size: 22px;
    line-height: 1.2;
    color: #0f172a;
  }

  .showcase {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 20px;
    align-items: start;
    margin-top: 24px;
  }

  #widget-slot {
    min-height: 120px;
  }

  @media (max-width: 900px) {
    .feature-grid,
    .showcase {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    .demo-page {
      width: min(100%, calc(100% - 20px));
      padding-top: 20px;
    }

    .hero {
      padding: 18px;
      border-radius: 24px;
    }

    .hero-copy h1 {
      font-size: 38px;
    }
  }
`;

document.head.appendChild(demoStyle);

mountSmartAssistant({
  container: '#widget-slot',
  title: '站内智能助手',
  greeting:
    '你好，这里是嵌入到宿主页中的 Web Component 版本。你可以先从右下角小球进入协作式，再试试切换到沉浸式，感受实时流式生成效果。',
  placeholder: '问点什么，比如“帮我讲讲这套交互为什么更顺滑？”',
});
