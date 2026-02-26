# 小林数学 - 小学四年级数学学习网站

专为小学四年级下学期设计的数学学习平台，基于人教版教材。

## 功能特点

- 📚 9大单元完整课程（四则运算、观察物体、运算定律、小数、三角形等）
- 🎮 游戏化练习系统（积分、徽章、等级、排行榜）
- 🏆 激励系统（每日任务、连击奖励、成就徽章）
- 📊 智能进度追踪与错题分析

## 技术栈

- **前端**: Next.js 14 + React 18 + TypeScript
- **样式**: Tailwind CSS
- **动画**: Framer Motion
- **图标**: Lucide React

## 安装运行

```bash
# 克隆项目
git clone https://github.com/startorchlmt/xiaolin-math.git
cd xiaolin-math

# 安装依赖
npm install

# 开发模式运行
npm run dev

# 浏览器访问 http://localhost:3000
```

## 项目结构

```
xiaolin-math/
├── src/
│   ├── app/
│   │   ├── page.tsx          # 首页（学习地图）
│   │   ├── practice/         # 练习页面
│   │   └── layout.tsx        # 布局组件
│   └── components/           # 公共组件
├── skills/                   # OpenClaw Skills
│   ├── math-curriculum/      # 课程数据
│   ├── question-generator/   # 题目生成
│   ├── game-engine/          # 游戏化引擎
│   ├── progress-tracker/     # 进度追踪
│   └── xiaolin-math/         # 整合入口
├── package.json
├── tailwind.config.js
└── next.config.js
```

## 课程单元

1. 四则运算（6课时）
2. 观察物体（3课时）
3. 运算定律（5课时）
4. 小数的意义和性质（6课时）
5. 三角形（5课时）
6. 小数的加法和减法（4课时）
7. 图形的运动（3课时）
8. 平均数与条形统计图（3课时）
9. 鸡兔同笼（2课时）

## 开发团队

- 开发者: Kimi Claw
- 用户: 木木老板 & 小林老板

## License

MIT
