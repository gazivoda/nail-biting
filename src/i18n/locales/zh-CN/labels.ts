// NEEDS NATIVE REVIEW (machine draft). Scope "labels", locale zh-CN.
import type { messages as en } from '../../scopes/labels';

export const messages: Record<keyof typeof en, string> = {
  'tag.stress': '压力',
  'tag.focus': '高度专注',
  'tag.boredom': '无聊',
  'tag.unknown': '不确定',
  'tag.urge': '冲动',
  'behavior.nail_biting.label': '咬指甲',
  'behavior.nail_biting.short': '指甲',
  'behavior.nail_biting.description': '指尖停留在嘴边约 0.6 秒。这是应用一直使用的检测方式。',
  'behavior.cuticle_skin_biting.label': '咬指缘和皮肤',
  'behavior.cuticle_skin_biting.short': '指缘',
  'behavior.cuticle_skin_biting.description': '与咬指甲相同的嘴部检测，以此名称记录。选择适合你的一项；两者共用一个检测，因此只能开启一个。',
  'behavior.nose_picking.label': '抠鼻子',
  'behavior.nose_picking.short': '鼻子',
  'behavior.nose_picking.description': '食指或小指指尖停留在鼻子处约 1.6 秒。',
  'behavior.eye_area_pulling.label': '拔睫毛和眉毛',
  'behavior.eye_area_pulling.short': '眼部',
  'behavior.eye_area_pulling.description': '拇指和另一根手指在眼睛或眉毛处捏合约 1.4 秒。',
  'behavior.face_skin_picking.label': '抠脸部皮肤',
  'behavior.face_skin_picking.short': '脸部皮肤',
  'behavior.face_skin_picking.description': '指尖在脸颊、下巴或额头上反复小幅移动约 3 秒。',
  'behavior.hair_pulling.label': '拔头发',
  'behavior.hair_pulling.short': '头发',
  'behavior.hair_pulling.description': '在额头上方做捏合动作约 2 秒。摄像头需要拍到你的头顶。',
};
