import type { ThemeName } from './theme'

export interface Fortune {
  level: string
  line: string
  todo: string
}

const CAT_FORTUNES: Fortune[] = [
  { level: '大吉', line: '今天适合被猫踩一脚，也适合什么都不做。', todo: '给自己倒一杯温水。' },
  { level: '中吉', line: '慢一点没关系，猫猫也是睡醒了才伸懒腰的。', todo: '站起来伸一个长长的懒腰。' },
  { level: '小吉', line: '你不需要一直有用，像猫一样发会儿呆也很好。', todo: '看窗外三分钟，什么都不想。' },
  { level: '吉', line: '今天的好运藏在很小的东西里，比如一声猫叫。', todo: '认真听一次身边的声音。' },
  { level: '平', line: '如果今天有点累，就学猫把肩膀放下来。', todo: '深呼吸三次，慢慢吐气。' },
  { level: '大吉', line: '猫猫已经把阳光留了一块给你。', todo: '去有光的地方站一会儿。' },
  { level: '中吉', line: '想不明白的事，可以先放在猫爪上。', todo: '把一件烦心事写在纸上，折起来。' },
  { level: '小吉', line: '今天会遇到一件刚刚好的小事，像猫刚好路过。', todo: '对一个人说一句谢谢。' },
  { level: '吉', line: '不必把每一分钟都填满，猫也常常一整个下午什么都不做。', todo: '允许自己发五分钟的呆。' },
  { level: '平', line: '今天适合像猫一样，早一点把自己团起来休息。', todo: '睡前把屏幕调暗一点。' },
  { level: '大吉', line: '你被认真地惦记着，只是你还不知道，猫猫就一直记得。', todo: '快给猫猫发个表情骚扰他！' },
  { level: '中吉', line: '猫猫在你脚边翻了个身，把今天的好运也翻了出来。', todo: '慢下来，喝口咖啡，享受悠闲时光。' },
  { level: '小吉', line: '有些答案会自己走过来，像猫悄悄跳上你的膝盖。', todo: '把问题留到明天再想。' },
  { level: '吉', line: '今天的风很轻，适合像猫一样慢慢走。', todo: '走一段不带目的的路。' },
  { level: '平', line: '今天就算什么都没完成，猫猫也不会少喜欢你一点。', todo: '给自己留一段不被打扰的时间。' },
  { level: '中吉', line: '你可以随时回来，猫猫都在这儿。', todo: '累了就关掉页面，去好好休息。' },
  { level: '大吉', line: '今天会有人像摸猫头一样，轻轻地对你好。', todo: '接受别人的一句关心。' },
  { level: '大吉', line: '猫猫偷偷把最后一块小鱼干留在了你的口袋里。', todo: '检查一下口袋，给自己一个小惊喜。' },
  { level: '大吉', line: '今天的你，值得被猫用头蹭一蹭。', todo: '抱一抱身边柔软的东西。' },
  { level: '大吉', line: '猫猫说：你今天的运气，比猫薄荷还香。', todo: '做一件让自己开心的小事。' },
  { level: '中吉', line: '像猫踩奶一样，把今天一点一点踩软。', todo: '慢慢地整理一下桌面。' },
  { level: '中吉', line: '猫猫打了个哈欠，意思是今天不用太用力。', todo: '午后来一次十分钟的小憩。' },
  { level: '中吉', line: '你的努力，猫猫都看在眼里，胡须都翘起来了。', todo: '给自己一句具体的夸奖。' },
  { level: '中吉', line: '今天就跟着猫的节奏走：吃好、睡好、晒好。', todo: '按时吃一顿热乎的饭。' },
  { level: '中吉', line: '猫猫的呼噜声，会把你的烦躁一点点震碎。', todo: '听一首安静的歌。' },
  { level: '中吉', line: '有猫陪着，普通的一天也有了毛茸茸的边。', todo: '找一个毛茸茸的东西摸一摸。' },
  { level: '小吉', line: '像猫追光斑一样，去追一件小小的乐趣。', todo: '看一眼今天的光影。' },
  { level: '小吉', line: '今天的一个小决定，会像猫尾巴一样轻轻扫过心情。', todo: '换个位置坐一会儿。' },
  { level: '小吉', line: '猫猫在窗台上替你占好了位置。', todo: '去窗边站一会儿，看看楼下。' },
  { level: '小吉', line: '你会收到一个像猫肉垫一样软软的瞬间。', todo: '记下一件今天的小确幸。' },
  { level: '小吉', line: '猫猫的尾巴轻轻勾了你一下，今天会有小惊喜。', todo: '走一条平时不走的路。' },
  { level: '小吉', line: '今天适合像猫一样，挑一个盒子钻进去待着。', todo: '找一个安静角落待十分钟。' },
  { level: '小吉', line: '你的一句话，会像猫叫一样让对方心软。', todo: '给在意的人发条消息。' },
  { level: '吉', line: '猫的胡须能感知风，你也能感知今天的温柔。', todo: '停下来感受一下风。' },
  { level: '吉', line: '今天不必争第一，猫从来只争最好的那块阳光。', todo: '把最好的位置留给自己。' },
  { level: '吉', line: '猫猫教你的：喜欢就靠近，不喜欢就走开。', todo: '拒绝一件不想做的事。' },
  { level: '吉', line: '今天迈的步子，可以像猫步一样轻。', todo: '走路时放慢一点。' },
  { level: '吉', line: '猫猫打了个喷嚏，把霉运都喷走了。', todo: '打个哈欠，重新开始。' },
  { level: '吉', line: '猫不会为打翻的杯子内疚太久，你也不必。', todo: '放过自己的一件小失误。' },
  { level: '吉', line: '今天适合像猫舔毛一样，慢慢把自己收拾好。', todo: '认真洗把脸，梳梳头发。' },
  { level: '吉', line: '猫猫相信你，就像相信自己一定能跳上柜子。', todo: '去做那件你犹豫很久的小事。' },
  { level: '吉', line: '阳光、纸箱、你的膝盖，猫的幸福很简单，你也可以。', todo: '数一数今天拥有的三样小东西。' },
  { level: '吉', line: '今天的运气，是猫猫用爪子一点点攒给你的。', todo: '攒下一点钱或一个小愿望。' },
  { level: '平', line: '像猫一样，今天也可以有很长很长的空白。', todo: '什么事都不安排十分钟。' },
  { level: '平', line: '猫猫没在等你成功，它只是在等你回家。', todo: '早点回家，慢慢吃饭。' },
  { level: '平', line: '今天的心情可以像猫耳朵一样，软软地垂下来。', todo: '允许自己有点小情绪。' },
  { level: '平', line: '猫猫蜷成一团，提醒你今天也可以收一收。', todo: '少看一会儿手机。' },
  { level: '平', line: '猫的一天有二十个小时在休息，你也值得。', todo: '今晚早一点上床。' },
  { level: '平', line: '今天不用解释太多，猫从不解释自己。', todo: '少说一句，多喝口水。' },
  { level: '中吉', line: '明天猫猫还会在，今天先安心睡吧。', todo: '睡前和猫猫说一句晚安。' },
]

const BEAR_FORTUNES: Fortune[] = [
  { level: '大吉', line: '今天适合抱一个软软的东西，也适合什么都不做。', todo: '给自己倒一杯温水。' },
  { level: '中吉', line: '慢一点没关系，小熊也是睡醒了才伸懒腰的。', todo: '站起来伸一个长长的懒腰。' },
  { level: '小吉', line: '你不需要一直有用，靠着树发会儿呆也很好。', todo: '看窗外三分钟，什么都不想。' },
  { level: '吉', line: '今天的好运藏在很小的东西里，比如一勺蜂蜜。', todo: '认真尝一口喜欢的东西。' },
  { level: '平', line: '如果今天有点累，就把肩膀放下来。', todo: '深呼吸三次，慢慢吐气。' },
  { level: '大吉', line: '小熊已经把树荫留了一块给你。', todo: '去有风的地方站一会儿。' },
  { level: '中吉', line: '想不明白的事，可以先放在熊爪上。', todo: '把一件烦心事写在纸上，折起来。' },
  { level: '小吉', line: '今天会遇到一件刚刚好的小事。', todo: '对一个人说一句谢谢。' },
  { level: '吉', line: '不必把每一分钟都填满，空着也很好。', todo: '允许自己发五分钟的呆。' },
  { level: '平', line: '今天适合早一点放下手机。', todo: '睡前把屏幕调暗一点。' },
  { level: '大吉', line: '你被认真地惦记着，只是你还不知道。', todo: '快给小熊发个表情骚扰他！' },
  { level: '中吉', line: '小熊觉得，你今天已经很努力了。', todo: '奖励自己一口喜欢的东西。' },
  { level: '小吉', line: '有些答案会自己走过来，不用追。', todo: '把问题留到明天再想。' },
  { level: '吉', line: '今天的风很轻，适合慢慢走。', todo: '走一段不带目的的路。' },
  { level: '平', line: '什么都不发生，也是一种好运。', todo: '安静地坐一会儿。' },
  { level: '中吉', line: '你可以随时回来，小熊都在这儿。', todo: '累了就关掉页面，去好好休息。' },
]

/** 本地日期对应的天数序号，同一天恒定 */
function dayIndex(date: Date) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000)
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b)
}

/** 与签文总数互质的步长，逐日推进时一整轮内不会重复 */
function stepFor(length: number) {
  let step = Math.max(1, Math.min(5, length - 1))
  while (step > 1 && gcd(step, length) !== 1) step -= 1
  return step
}

/** 12 月 1 日：猫咪和狐狸在一起满十二个月的纪念签，只在当天出现。 */
const CAT_ANNIVERSARY: Fortune = {
  level: '大吉',
  line: '十二月一号，是狐狸和猫猫在一起的第十二个月啦～',
  todo: '和猫猫，安静地庆祝一会儿。',
}

export function fortuneFor(theme: ThemeName, date = new Date()): Fortune {
  // 纪念日固定送这一支，不参与轮换，其他日子不会抽到
  if (theme === 'cat' && date.getMonth() === 11 && date.getDate() === 1) return CAT_ANNIVERSARY
  const list = theme === 'bear' ? BEAR_FORTUNES : CAT_FORTUNES
  // 主题之间错开半轮，切换主题时不会读到同一句
  const offset = theme === 'bear' ? Math.floor(list.length / 2) : 0
  const index = (dayIndex(date) * stepFor(list.length) + offset) % list.length
  return list[index]
}
