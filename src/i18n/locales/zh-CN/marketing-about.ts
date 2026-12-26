// NEEDS NATIVE REVIEW (machine draft). Scope "marketing-about", locale zh-CN.
import type { messages as en } from '../../scopes/marketing-about';

export const messages: Record<keyof typeof en, string> = {
  'bc.about': '关于',
  'hero.title': '关于 Stop <hl>Biting</hl>',
  'hero.lede': '由一个咬指甲的人，为咬指甲的人打造。这就是它诞生的原因。',
  'story.heading': '创始人的故事',
  'story.p1': '我是 Igor Gazivoda，一名软件开发者。我咬了 20 多年指甲。不是偶尔，而是不停地、不自觉地咬，直到已经咬伤了才发现。',
  'story.p2': '我什么都试过：苦味甲油、提醒手环、全凭意志力。它们失败的方式都一样。这个习惯是自动的，发生在意识的门槛之下。等我注意到手在嘴里时，我已经咬了 30 秒。',
  'story.p3': '读到关于习惯逆转训练（HRT）的研究时，我明白了为什么其他方法都失败了。HRT 的核心观点是，瓶颈在于觉察：你无法打断一个自己都不知道正在发生的习惯。这种黄金标准疗法的第一步就是“觉察训练”，先于其他一切。',
  'story.p4': '我有摄像头，也会写代码。我知道 MediaPipe 可以在设备上进行手部追踪。于是我做出了觉察这一部分，也就是 HRT 中最难独自完成的部分。',
  'does.heading': 'Stop Biting 做什么',
  'does.p1': 'Stop Biting 使用你电脑的摄像头和 Google 的 MediaPipe 框架（编译为 WebAssembly，完全在你的浏览器中运行）来检测你的手何时移向嘴巴。一旦发生，就会响起警报声。',
  'does.p2': '这个警报就是外部的觉察信号，HRT 研究认为它是疗法中最关键的部分。它能捕捉到自我监测遗漏的时刻，而大多数咬指甲都是在你没注意时发生的。',
  'does.p3': '应用还会为每次检测记录时间，让你看到真实的频率，而不是自己估计的频率。真实的计数而非猜测，才能让这个习惯变成你可以着手改变的事情。',
  'privacy.heading': '隐私：不可妥协',
  'privacy.p1': '应用会使用你的摄像头，这需要信任。我的设计让这种信任可以被验证，而不只是口头承诺。',
  'privacy.p2': '所有视频处理都在你的设备上通过 WebAssembly 运行。不会传输任何视频、画面或检测结果。应用加载后，你可以断开网络，它的运行完全一样。你可以在应用运行时观察网络流量来验证。',
  'privacy.p3': '{sync, select, on {你的警报和咬指甲记录保存在浏览器中，只有在你开启同步后才会复制到你的账户。} other {你的警报和咬指甲记录保存在浏览器中。}}网站使用 Google Analytics 统计页面访问量，其中绝不包含任何来自摄像头的内容。',
  'tech.heading': '技术',
  'tech.p1': '检测模型基于 <link>Google MediaPipe 的 Hand Landmarker</link>，它能定位 21 个手部关键点。Stop Biting 每秒运行它五次。模型在 WebAssembly（所有现代浏览器都支持的沙盒化二进制执行格式）中运行，因此无法访问网络，也无法读取浏览器沙盒之外的文件。',
  'tech.p2': '嘴部接近检测会在每一帧中比较手部关键点与脸部关键点的坐标。当某个手部关键点在嘴部区域的检测阈值内持续一段时间，警报就会触发。',
  'site.heading': '本网站的内容是如何写成的',
  'site.p1': '这里的每篇文章、指南和对比都由我撰写。我是开发者，不是临床医生。<link>编辑政策与更正页面</link>明确说明了这对你阅读的内容意味着什么：各种说法如何标注来源，我对竞品的描述如何核实，以及如何告诉我网站上的错误。',
};
