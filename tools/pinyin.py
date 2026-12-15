# pinyin given names -> approximate IPA for the English voice (tones dropped)
INI=[('zh','dʒ'),('ch','tʃ'),('sh','ʃ'),('b','b'),('p','p'),('m','m'),('f','f'),('d','d'),('t','t'),('n','n'),('l','l'),('g','ɡ'),('k','k'),('h','h'),('j','dʒ'),('q','tʃ'),('x','ʃ'),('r','ɹ'),('z','dz'),('c','ts'),('s','s'),('y','j'),('w','w'),('','')]
FIN={'a':'ɑ','o':'ɔ','e':'ə','i':'i','u':'u','v':'y','ai':'aɪ','ei':'eɪ','ao':'aʊ','ou':'oʊ','an':'ɑn','en':'ən','ang':'ɑŋ','eng':'əŋ','ong':'ʊŋ','er':'ɑɹ',
 'ia':'jɑ','ie':'jɛ','iao':'jaʊ','iu':'joʊ','ian':'jɛn','in':'in','iang':'jɑŋ','ing':'iŋ','iong':'jʊŋ','ua':'wɑ','uo':'wɔ','uai':'waɪ','ui':'weɪ','uan':'wɑn','un':'wən','uang':'wɑŋ','ue':'wɛ','ve':'wɛ'}
def syl(s):
    for a,ia in INI:
        if s.startswith(a):
            f=s[len(a):]
            if f in FIN:
                fi=FIN[f]
                if a in ('j','q','x','y'):  # u = ü after these
                    if f=='u':fi='y' if a!='y' else 'u'
                    if f=='ue':fi='wɛ'
                    if f=='uan':fi='wɛn'
                    if f=='un':fi='yn'
                if a in ('z','c','s','zh','ch','sh','r') and f=='i':fi='ə'
                if a=='y' and f in ('i','in','ing'):return fi
                if a=='w' and f in ('u',):return 'wu'
                if a=='y' and f.startswith('a'): return 'j'+FIN[f]
                if a=='y' and f in('e',):return 'jɛ'
                if a=='y' and f=='ou':return 'joʊ'
                if a=='y' and f=='ong':return 'jʊŋ'
                if a=='w' and f in ('a','o','ai','ei','an','en','ang','eng'):return 'w'+FIN[f]
                return ia+fi
    return None
def parse(w):
    w=w.lower()
    if not w:return []
    for L in range(min(6,len(w)),0,-1):
        p=syl(w[:L])
        if p is not None:
            rest=parse(w[L:])
            if rest is not None:return [p]+rest
    return None
def ipa(name):
    p=parse(name)
    if not p:return None
    return 'ˈ'+p[0]+''.join(('ˌ'+x) for x in p[1:])
NAMES='''Wei Hao Yu Jie Ming Lei Jun Tao Chen Xin Yi Bo Kai Lin Long Peng Qiang Rui Tian Xiang Yang Yong Zhen Zhi Hui Hong Jing Li Na Ning Qing Shan Ting Xue Yan Ying Yue Yun Zhe Feng Fei Gang Hua Jian Kang Le Liang Lu Ping Qi Shu Song Wen Xiao Xu Zhao Zhou
Haoran Zihan Yuxuan Zixuan Junjie Haoyu Yichen Ruixuan Xiaoming Haoxuan Yuhang Zihao Mingyu Yifan Junhao Jiahao Zhiyuan Yuchen Tianyu Hongyu Chenxi Xinyi Yutong Yixuan Zhiwei Jiayi Yiming Zeyu Zirui Haotian Jinyu Siyuan Xiaoyu Yuze Yuhao Hanwen Mingze Jiaxin Shuyi Xinyu Yuxin Zhihao Ziyi Siqi Ruoxi Yiran Kexin Shiyu Xiaoyi Yunxi Ziyu Tianyi Xiaolong Xiaohui Weiwei Lili Tingting Jingjing Lele Doudou Dabao Xiaobao Bobo Tiantian Haohao Xuanxuan Mingming Yangyang Lanlan Huanhuan Dongdong Pengpeng Kaikai Yueyue Tongtong Xinxin Ranran Chenchen Jiajia Xiaobai Xiaotian Xiaokai Xiaojun Xiaolin Xiaowei Xiaoyang Xiaofeng Xiaogang Xiaohu Xiaohua Zhiming Zhihong Zhijun Zhiqiang Jianguo Jianhua Jianjun Weiming Weijie Junwei Junyi Junxi Jiarui Jiaming Jiayu Haoming Haoze Haonan Yinan Yihan Yixin Yijun Yiheng Zhengyang Zhenyu Ziming Zichen Zijun Zixin Ruiyang Ruihan Ruize Runze Shengli Shuang Wenjie Wenhao Wenxuan Xinran Xuanyu Yanan Yaxin Yuqi Yuting Yuwei Yuyang Zhuoran Qiyu Qianqian Mengmeng Mengyao Muchen Pengfei Shenghao Tianhao Tianle Xiaochen Xiaoxiao Xiaoqing Xiaoyan Xinyue Yanyan Yuanyuan Zhixuan Wanting Wenjing Shiqi Shihan Jinxi Jingyi Jiaqi Junyu Kaiwen Lingyun Minghao Mingxuan Qinghe Ronghao Ruochen Shaoqi Sihan Siyu Tianrui Wenyu Xianglong Xiaodong Xinhe Xuyang Yanxi Yihang Yongjie Yuanhang Zekai Zhaoyang Zhenhao Zhongyi Ziqi Zixuan'''.split()
