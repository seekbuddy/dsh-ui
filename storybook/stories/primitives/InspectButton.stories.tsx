import type { Meta, StoryObj } from '@storybook/react-vite'
import { InspectButton } from '@seekbuddy/dsh-ui'

const meta = {
  title: '镜像层（上游同步）/InspectButton',
  component: InspectButton,
  parameters: {
    docs: {
      description: {
        component: `过程行下方的「查看详情」小按钮：平时透明但占位，最近的 \`[data-inspect-scope]\` 祖先被悬停或按钮获得键盘焦点时显示，出现时不会推动布局。上游同步件（\`dsh-v0.3.0-rc.4\` 新增），源码不改。

**什么时候用**：展开的过程行需要一个不抢眼的详情入口。
**什么时候不用**：主要操作用 \`Button\`；祖先没有 \`data-inspect-scope\` 时，鼠标用户看不到它。
**可访问性**：原生 \`<button>\`，始终在 Tab 顺序里，聚焦即显示；不支持悬停的设备上常显。\`label\` 由调用方本地化。
**相关 token**：\`--dsw-alias-border-l3\`、\`--dsw-alias-bg-base\`、\`--dsw-alias-label-secondary\`、\`--dsw-alias-interactive-bg-hover-solid\`。`,
      },
    },
  },
  args: { label: '查看详情', onClick: () => {} },
  argTypes: { onClick: { control: false } },
  render: (args) => (
    <div
      data-inspect-scope=""
      style={{ display: 'grid', width: 320, padding: 12, borderRadius: 8, background: 'var(--dsw-alias-bg-layer-2)' }}
    >
      <span>已读取 3 个文件</span>
      <InspectButton {...args} />
    </div>
  ),
} satisfies Meta<typeof InspectButton>
export default meta
type Story = StoryObj<typeof meta>

/** 把指针移到卡片上，或用 Tab 聚焦，按钮就会出现。 */
export const Default: Story = {}
