import { useRef } from 'react'
import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { MarqueeText, useHoverMarquee } from '@seekbuddy/dsh-ui'

interface MarqueeDemoProps extends ComponentProps<typeof MarqueeText> {
  /** 对应 `useHoverMarquee` 的 `hold`：不用悬停也保持滚动。 */
  hold?: boolean
}

/** 行接住指针事件，文字元素只负责裁切和滚动。 */
function MarqueeDemo({ hold = false, children }: MarqueeDemoProps) {
  const textRef = useRef<HTMLSpanElement>(null)
  const marquee = useHoverMarquee(textRef, { hold })
  return (
    <div
      {...marquee}
      style={{
        display: 'flex',
        width: 220,
        padding: '8px 12px',
        borderRadius: 8,
        background: 'var(--dsw-alias-bg-layer-2)',
      }}
    >
      <MarqueeText ref={textRef}>{children}</MarqueeText>
    </div>
  )
}

const meta = {
  title: '镜像层（上游同步）/MarqueeText',
  component: MarqueeText,
  parameters: {
    docs: {
      description: {
        component: `单行文字，放不下时显示省略号；配合 \`useHoverMarquee(ref, { hold })\`，指针停在所在行上时以 30px/s 滚到末尾并停住，离开后立刻回到开头。超出不足 8px 时不滚动。上游同步件（\`dsh-v0.3.0-rc.4\` 新增），源码不改。

**什么时候用**：侧栏会话标题这类宽度固定、又想看到全文的行。把 hook 返回的两个指针回调展开到**行**上，不是文字上。行的菜单打开时传 \`hold: true\`，文字保持在末尾。
**什么时候不用**：多行文字；需要复制或长时间阅读全文时用 \`Tooltip\` / \`HoverCard\`。
**可访问性**：全文始终在 DOM 里，读屏不受影响；触屏不触发；系统开启「减少动态效果」时直接显示末尾。键盘用户看不到滚动，必要时用 \`hold\` 跟随焦点。
**相关 token**：无。`,
      },
    },
  },
  args: { children: '把支付模块的重试逻辑改成指数退避并补上单元测试' },
} satisfies Meta<typeof MarqueeText>
export default meta
type Story = StoryObj<typeof meta>

/** 悬停整行，文字滚到末尾。 */
export const Default: Story = { render: (args) => <MarqueeDemo {...args} /> }

/** `hold`：不悬停也滚动，用于行的菜单打开时。 */
export const Held: Story = { render: (args) => <MarqueeDemo {...args} hold /> }

/** 放得下的文字不滚动。 */
export const Fits: Story = { args: { children: '短标题' }, render: (args) => <MarqueeDemo {...args} /> }
