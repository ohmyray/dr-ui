[English](README.md) | 简体中文

# @israyyo/dr-ui

**D**ocumentation **R**eact **UI** —— 面向文档站的 React UI 组件库，发布为 `@israyyo/dr-ui`。

本项目基于 Mapbox 的 [dr-ui](https://github.com/mapbox/dr-ui) 分支维护，适配 React 19 与现代构建工具，并提供完整的组件文档与示例站。

在线文档：<https://ohmyray.github.io/dr-ui/>

## 安装

**环境要求**

- Node.js >= 18
- npm ^9

```bash
npm install @israyyo/dr-ui
```

**Peer Dependencies**

- `react`: `^16.14.0 || ^18.0.0 || ^19.0.0`
- `react-dom`: `^16.14.0 || ^18.0.0 || ^19.0.0`

组件样式基于 Mapbox Assembly 的样式类，使用组件时请同时引入 Mapbox Assembly（或 `@mapbox/mbx-assembly`）及对应样式。

## 使用

**按需引入单个组件。** 所有组件均暴露在 `@israyyo/dr-ui/{component-name}` 下，例如：

```js
import Card from '@israyyo/dr-ui/card';
import BackToTopButton from '@israyyo/dr-ui/back-to-top-button';
```

这样只有组件本身及其依赖会被打包进产物。

## 组件

- **基础与布局**：`Card`、`PageLayout`、`OverviewHeader`、`IndexCard`、`Note`（支持 `action`、`dismissible`）、`Quote`、`DefinitionList`、`Timeline`、`Steps`、`Kbd`、`Table`、`Figure`
- **交互与导航**：`Tabs`、`Accordion`、`NavigationAccordion`、`Search`、`BackToTopButton`、`CodeTabs`、`CodeSnippet`、`ImageGallery`、`ImageCompare`、`VideoEmbed`
- **文档展示**：`Breadcrumb`、`OnThisPage`、`Tag`、`Feedback`、`BookImage`、`ExampleImage`、`PlaygroundImage`、`Plugins`
- **主题与工具**：`themes`、`icons`、`helpers` 等

每个组件的 API、示例和交互说明见文档站：`docs/src/pages/components/`。

## 开发

```bash
# 安装依赖
npm install

# 本地启动文档站
npm run start-docs

# 构建文档站（产物位于 docs/_site）
npm run build-docs

# 构建组件包（产物位于 pkg）
npm run build

# 运行测试
npm test

# 代码检查与格式化
npm run lint
npm run format
```

**目录结构**

- `src/components/`：组件源码、示例（`examples/`）与单元测试（`__tests__/`）
- `src/test-cases-app/`：本地组件测试应用
- `docs/`：文档站（基于 `@israyyo/batfish`）
- `scripts/`：构建与文档数据生成脚本
- `pkg/`：组件构建产物

## 协议

BSD-2-Clause，详见 [LICENSE](LICENSE)。
