import { Plus, Settings, X } from 'lucide-react';
import { useState } from 'react';
import { mountPage, subscription } from '../../ui-page/harness';
import { Button } from '../../../src/renderer/components/ui/button';
import { SettingsCard } from '../../../src/renderer/components/ui/settings-rows';
import { ChromeIconButton } from '../../../src/renderer/components/title-bar/ChromeIconButton';
import { Slider } from '../../../src/renderer/components/ui/slider';
import { Switch } from '../../../src/renderer/components/ui/switch';
import { AppearanceSection } from '../../../src/renderer/components/settings/AppearanceSection';
import { WallpaperSettingsProvider } from '../../../src/renderer/hooks/useWallpaperSettings';
import { DEFAULT_APPEARANCE_SETTINGS } from '../../../src/shared/appearanceSettings';
import { SendButton } from '../../../src/renderer/components/new-chat/SendButton';
import { FastModeToggle } from '../../../src/renderer/components/new-chat/FastModeToggle';
import { Tip } from '../../../src/renderer/components/ui/tooltip';
import { Toast } from '../../../src/renderer/components/ui/toast/Toast';
import { Popover, PopoverContent, PopoverTrigger } from '../../../src/renderer/components/ui/popover';

function Controls() {
  const [count, setCount] = useState(0);
  return <main className="mx-auto max-w-[900px] space-y-6 p-8 text-[var(--text-primary)]" data-theme-sample>
    <h1 className="text-24">我的世界 · Minecraft</h1>
    <SettingsCard className="space-y-6 p-6">
      <p className="text-16">游戏菜单 / Game menu</p>
      <div className="flex flex-wrap items-center gap-4">
        <Button data-check="filled" onClick={() => setCount(count + 1)}>继续游戏</Button>
        <Button variant="secondary">选项…</Button>
        <Button variant="cta">完成</Button>
        <Button disabled data-check="disabled">暂不可用</Button>
        <Button tone="danger-solid">删除</Button>
        <span data-check="count">{count}</span>
      </div>
      <div className="flex items-center gap-4">
        <ChromeIconButton aria-label="添加" data-check="bare"><Plus size={18} /></ChromeIconButton>
        <ChromeIconButton aria-label="设置"><Settings size={18} /></ChromeIconButton>
        <ChromeIconButton aria-label="关闭"><X size={18} /></ChromeIconButton>
        <Button tone="quiet">无底文字按钮</Button>
        <FastModeToggle enabled={false} onToggle={() => {}} />
        <SendButton disabled={false} onClick={() => {}} />
        <SendButton disabled={false} isStreaming onClick={() => {}} />
        <SendButton disabled={false} companionVoice action="voice" onClick={() => {}} />
      </div>
      <label className="flex items-center gap-4">世界名称 <input className="h-9 px-3" defaultValue="奶蛙的世界" /></label>
      <label className="flex items-center gap-3"><input type="checkbox" className="size-5" defaultChecked />保留奶龙奶蛙素材</label>
      <label><input type="checkbox" data-check="native-checkbox" />自动使用</label>
      <div className="flex items-center gap-6"><Switch aria-label="声音" defaultChecked /><Slider aria-label="音量" defaultValue={[65]} className="w-64" /></div>
      <p className="text-14">中文像素字体：你好，世界！ English 0123456789</p>
      <p className="text-13 text-[var(--text-secondary)]">实际 Cindy 控件；Minecraft 主题独立处理材质、比例和图标。</p>
      <textarea aria-label="代码字体预览" className="font-mono w-full" defaultValue="const world = 'Minecraft';" data-check="code-font" />
    </SettingsCard>
  </main>;
}

function Surfaces() {
  return <main className="flex min-h-screen flex-col items-center gap-12 p-12 pt-24">
    <Tip text="开始语音输入 · Ctrl + Shift + Space" forceOpen side="top">
      <Button data-check="tip-trigger">语音输入</Button>
    </Tip>
    <Toast item={{ id: 'appearance-preview', variant: 'success', title: '设置已保存', message: '新的外观已应用', duration: 0, createdAt: 0, exiting: false }} />
    <Popover defaultOpen><PopoverTrigger asChild><Button>选择操作</Button></PopoverTrigger>
      <PopoverContent side="bottom" onOpenAutoFocus={event => event.preventDefault()}>
        <p className="mb-3">操作选项</p>
        <input aria-label="搜索操作" placeholder="搜索操作…" className="mb-3 h-9 w-full px-2" />
        <Button className="w-full">确认</Button>
      </PopoverContent>
    </Popover>
  </main>;
}

void mountPage({
  route: '/settings/appearance',
  host: {
    localThemes: { list: async () => ({ success: true, themes: [] }) },
    appearanceSettings: {
      getSync: () => DEFAULT_APPEARANCE_SETTINGS,
      get: async () => DEFAULT_APPEARANCE_SETTINGS,
      onChanged: subscription('appearance'),
    },
  },
  render: ({ case: scenario }) => scenario === 'minecraft-appearance'
    ? <WallpaperSettingsProvider desktopBackground={false}><main className="mx-auto max-w-[1080px] p-8"><AppearanceSection /></main></WallpaperSettingsProvider>
    : scenario === 'minecraft-surfaces' ? <Surfaces /> : <Controls />,
});
