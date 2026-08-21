// 负责定义组件属性
export default {
  icon: {
    type: String,
    required: true,
  },
  size: {
    type: String,
  },
  rotation: {
    type: [Number, String],
  },
  // 翻转
  flip: {
    type: [Number, String],
  },
  // 动画
  beat: Boolean,
  'beat-fade': Boolean,
  bounce: Boolean,
  fade: Boolean,
  shake: Boolean,
  spin: Boolean,
  'spin-reverse': Boolean,
  'spin-pulse': Boolean,

  // 自定义属性
  type: String,
  color: String,
}
