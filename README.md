# PPT Master Provider

上传论文 PDF 或 TeX 源码，自动生成可编辑的 PowerPoint 演示文稿。
![img.png](img.png)
## 功能

- 支持 OpenAI、DeepSeek、Anthropic、Google Gemini、小米 MiMo 多种模型
- 多智能体流水线：Strategist → Executor → Critic 三阶段协作
- 上传 PPT 模板自动跟随配色、字体、布局风格
- 支持中文、英文及自定义语言输出
- 生成后可反馈迭代优化，支持版本对比与回溯
- 实时预览，输出原生可编辑 PPTX 文件

## 环境要求

- Python 3.11+
- uv（Python 包管理器）
- Node.js 18+（含 npm）

## 安装

1. 安装 Python、uv、Node.js

2. 克隆项目并安装依赖

```bash
git clone https://github.com/CRui5in/paper-ppt-agent.git
cd paper-ppt-agent
uv sync --locked
cd frontend && npm install && cd ..
```

3. 配置 API Key

```bash
cp .env.example .env
```

编辑 `.env`，填入至少一个模型的 API Key：

```env
OPENAI_API_KEY=sk-xxx
DEEPSEEK_API_KEY=sk-xxx
ANTHROPIC_API_KEY=sk-ant-xxx
GEMINI_API_KEY=AIza-xxx
XIAOMI_API_KEY=xxx
```

## 启动

双击 `start-dev.bat`（Windows）或执行 `sh start-dev.sh`（Linux/macOS），会自动打开浏览器访问 http://127.0.0.1:5173 。

手动启动：

```bash
# 终端 1 — 后端
uv run python -m uvicorn backend.app:app --host 127.0.0.1 --port 8000 --reload --reload-dir backend

# 终端 2 — 前端
cd frontend
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

## 使用

1. 打开页面，上传论文（PDF、TeX 源码或压缩包）
2. 左侧配置模型和 API Key
3. 设置画布比例、语言、页数、详略程度、模板等
4. 点击"开始生成"，右侧实时预览
5. 生成完成后下载 PPTX，可选页面反馈迭代

## 项目结构

```
backend/          # Python FastAPI 后端
  api/            # API 端点
  llm/            # LLM 提供商抽象层
  orchestrator/   # 流水线编排
  parser/         # 论文解析
  generator/      # 生成与导出
  session/        # 会话与任务管理
frontend/         # React + TypeScript 前端
assets/           # 模板、图标等静态资源
```

## 参考

- [PPTAgent](https://github.com/icip-cas/PPTAgent)
- [ppt-master](https://github.com/hugohe3/ppt-master)
- [paper-ppt-agent](https://github.com/CRui5in/paper-ppt-agent)

## 许可证

MIT

## 免责声明

本项目由 AI 辅助生成，包括代码、架构设计和文档。尽管经过人工审查，但可能存在潜在问题。本项目生成的演示文稿内容由 AI 模型产出，仅供参考，不构成专业建议。使用者应对生成内容的准确性和合规性自行负责。使用本工具即表示您同意以上条款。
