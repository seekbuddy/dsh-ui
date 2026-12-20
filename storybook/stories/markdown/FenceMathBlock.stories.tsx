import '@seekbuddy/dsh-ui/katex.css'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FenceMathBlock } from '@seekbuddy/dsh-ui/markdown'

const meta = {
  title: '镜像层（上游同步）/Markdown/FenceMathBlock',
  component: FenceMathBlock,
  parameters: {
    docs: {
      description: {
        component: `\`MarkdownText\` 渲染 \`math\` 围栏时用的独立公式块，输入是不带分隔符的 TeX。和 \`FenceCodeBlock\` 一样，主要给 \`MarkdownDelegate.renderCode\` 兜底。上游同步件（\`dsh-v0.3.0-rc.4\` 新增），源码不改。

**什么时候用**：写 \`renderCode\` 时把 \`math\` 围栏交回内置渲染。
**什么时候不用**：正文里的 \`$…$\` / \`$$…$$\` 由 \`MarkdownText\` 自己处理。
**可访问性**：KaTeX 同时输出 MathML，供读屏读取。
**相关 token**：无；需要引入 \`@seekbuddy/dsh-ui/katex.css\`。`,
      },
    },
  },
  args: { code: 'E = mc^2' },
} satisfies Meta<typeof FenceMathBlock>
export default meta
type Story = StoryObj<typeof meta>

/** 一行公式。 */
export const Default: Story = {}

/** 多行对齐。 */
export const Aligned: Story = {
  args: { code: '\\begin{aligned}\n  a &= b + c \\\\\n  d &= e - f\n\\end{aligned}' },
}

/** 无法解析的 TeX 显示为错误文本，不抛错。 */
export const Invalid: Story = { args: { code: '\\frac{1}{' } }
