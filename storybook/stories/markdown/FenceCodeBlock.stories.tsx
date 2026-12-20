import type { Meta, StoryObj } from '@storybook/react-vite'
import { FenceCodeBlock, MarkdownDelegateProvider, MarkdownText } from '@seekbuddy/dsh-ui/markdown'
import { markdownCodeLabels, markdownLabels } from './labels.ts'

const DIFF = `--- a/retry.ts
+++ b/retry.ts
@@ -1,2 +1,2 @@
-const delay = 1000
+const delay = Math.min(30_000, 1000 * 2 ** attempt)
 await sleep(delay)`

const DOCUMENT = `自定义 \`chart\` 围栏，其余照旧：

\`\`\`chart
12, 30, 18
\`\`\`

\`\`\`ts
const answer = 42
\`\`\`
`

const meta = {
  title: '镜像层（上游同步）/Markdown/FenceCodeBlock',
  component: FenceCodeBlock,
  parameters: {
    docs: {
      description: {
        component: `\`MarkdownText\` 渲染一个代码围栏时用的内置代码块。主要给 \`MarkdownDelegate.renderCode\` 兜底：\`renderCode\` 一旦提供，就会接管**所有**带语言的围栏（包括 \`diff\` 和 \`math\`），自己不处理的要交回 \`FenceCodeBlock\` / \`FenceMathBlock\`。上游同步件（\`dsh-v0.3.0-rc.4\` 新增），源码不改。

**什么时候用**：写 \`renderCode\` 时渲染不归自己管的围栏。
**什么时候不用**：单独展示一段代码，直接用 \`CodeBlock\`。
**可访问性**：同 \`CodeBlock\`，复制按钮文案来自 \`labels\`。
**相关 token**：同 \`CodeBlock\`。`,
      },
    },
  },
  args: { lang: 'ts', code: 'const answer = 42', streaming: false, labels: markdownCodeLabels },
  argTypes: { labels: { control: false } },
} satisfies Meta<typeof FenceCodeBlock>
export default meta
type Story = StoryObj<typeof meta>

/** 普通代码。 */
export const Default: Story = {}

/** `lang="diff"`：按统一 diff 逐行着色。 */
export const Diff: Story = { args: { lang: 'diff', code: DIFF } }

/** 配合 `renderCode`：`chart` 自己画，其他围栏交回 `FenceCodeBlock`。 */
export const AsFallback: Story = {
  render: () => (
    <MarkdownDelegateProvider
      renderCode={({ lang, code, streaming }) =>
        lang === 'chart' ? (
          <strong>图表数据：{code}</strong>
        ) : (
          <FenceCodeBlock lang={lang} code={code} streaming={streaming} labels={markdownCodeLabels} />
        )
      }
    >
      <MarkdownText text={DOCUMENT} labels={markdownLabels} />
    </MarkdownDelegateProvider>
  ),
}
