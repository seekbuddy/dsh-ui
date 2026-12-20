import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DropZone } from '@seekbuddy/dsh-ui'
import type { DropZoneRect } from '@seekbuddy/dsh-ui'
import { IconUploadOutlineRegular } from '@seekbuddy/dsh-ui/icons'

/** 拖动开始时量出目标区域，拖动期间把投放区 portal 到 body，结束后卸载。 */
function DropZoneDemo({ rect: _rect, onDrop: _onDrop, ...rest }: ComponentProps<typeof DropZone>) {
  const targetRef = useRef<HTMLDivElement>(null)
  const [rect, setRect] = useState<DropZoneRect | null>(null)
  const [count, setCount] = useState(0)
  return (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
      <div
        draggable
        onDragStart={(event) => {
          event.dataTransfer.setData('text/plain', '会话')
          const box = targetRef.current?.getBoundingClientRect()
          // 推迟一拍再挂载：有的浏览器在 dragstart 里改 DOM 会直接取消拖动。
          if (box) setTimeout(() => setRect({ left: box.left, top: box.top, width: box.width, height: box.height }))
        }}
        onDragEnd={() => setRect(null)}
        style={{ padding: '8px 12px', border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 8, cursor: 'grab' }}
      >
        拖我到下面
      </div>
      <div
        ref={targetRef}
        style={{
          display: 'grid',
          placeItems: 'center',
          width: 360,
          height: 160,
          borderRadius: 12,
          background: 'var(--dsw-alias-bg-layer-2)',
        }}
      >
        已放下 {count} 次
      </div>
      {rect !== null &&
        createPortal(
          <DropZone
            {...rest}
            rect={rect}
            onDrop={() => {
              setCount((value) => value + 1)
              setRect(null)
            }}
          />,
          document.body,
        )}
    </div>
  )
}

const meta = {
  title: '镜像层（上游同步）/DropZone',
  component: DropZone,
  parameters: {
    docs: {
      description: {
        component: `**应用内拖动**的投放区：盖住 \`rect\` 指定的视口矩形，虚线卡片写明松手会做什么，指针进入时变成强调色，放下时调 \`onDrop\`。同屏多个投放区时只显示指针所在的那一个。上游同步件（\`dsh-v0.3.0-rc.4\` 新增），源码不改。

**什么时候用**：把应用里的一行、一个标签拖到某块区域。调用方在拖动期间把它 portal 到 body，结束后卸载。
**什么时候不用**：从系统拖文件进来上传，用扩展层 \`Upload\`；\`onDrop\` 不带事件，拿不到文件。
**可访问性**：拖放只有指针能用，同一个动作必须另有键盘入口（菜单项或按钮）。
**相关 token**：\`--dsw-alias-border-l2\`、\`--dsw-alias-brand-primary-new-colorprimary-new-color\`、\`--dsw-alias-bg-base\`。`,
      },
    },
  },
  args: {
    rect: { left: 0, top: 0, width: 360, height: 160 },
    icon: <IconUploadOutlineRegular />,
    label: '在新面板中打开',
    quiet: false,
    raised: false,
    onDrop: () => {},
  },
  argTypes: { rect: { control: false }, icon: { control: false }, onDrop: { control: false } },
  render: (args) => <DropZoneDemo {...args} />,
} satisfies Meta<typeof DropZone>
export default meta
type Story = StoryObj<typeof meta>

/** 开始拖动后投放区出现，拖进去变成强调色，松手计数加一。 */
export const Default: Story = {}

/** `quiet`：指针进入之前不显示卡片，避免挡住下面的内容。 */
export const Quiet: Story = { args: { quiet: true } }
