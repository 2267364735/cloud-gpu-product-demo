export const navbarLinks = [
  { label: '最新活动', href: '#activities' },
  { label: '产品', href: '#products' },
  { label: '解决方案', href: '#solutions' },
  { label: '定价', href: '#pricing' },
  { label: '企业中心', href: '#enterprise' },
  { label: '云市场', href: '#marketplace' },
  { label: '开发者', href: '#developers' },
  { label: '客户支持', href: '#support' },
  { label: '合作与生态', href: '#ecosystem' },
  { label: '了解我们', href: '#about' },
];

export const heroContent = {
  title: 'GPU 云服务器',
  subtitle:
    '基于高性能 GPU 实例，为深度学习、图形渲染、科学计算等场景提供极致并行计算能力。弹性扩展，按需配置，助力您的业务快速创新。',
  buttons: [
    { text: '立即选购', type: 'primary' as const, href: '#purchase' },
    {
      text: '产品文档',
      type: 'secondary' as const,
      href: '#docs',
      icon: 'book' as const,
    },
    {
      text: '价格计算器',
      type: 'tertiary' as const,
      href: '#calculator',
      icon: 'calculator' as const,
    },
  ],
  specs: [
    { label: 'GPU 型号', value: 'NVIDIA A100' },
    { label: '显存', value: '80 GB HBM2e' },
    { label: 'CUDA 核心', value: '6,912' },
    { label: '带宽', value: '2 TB/s' },
  ],
  performanceBadge: { text: '性能提升 3.5x', icon: 'lightning' as const },
};

export const advantages = [
  {
    icon: 'parallel',
    title: '极致并行计算能力',
    description: '单实例最高 6,912 CUDA 核心，支持 FP64/FP32/TF32 混合精度计算',
    stat: '计算效率提升 3.2x',
  },
  {
    icon: 'scale',
    title: '弹性资源扩展',
    description: '秒级扩容至 100+ GPU 实例，支持自动伸缩组管理',
    stat: '资源调度延迟 < 50ms',
  },
  {
    icon: 'security',
    title: '企业级安全防护',
    description: 'GPU 实例专属 VPC 网络隔离，DDoS 防护 100Gbps',
    stat: '安全合规认证 12+',
  },
];

export const relatedProducts = [
  {
    icon: 'cvm',
    name: '云服务器',
    description: '高性能计算实例，支持 GPU/CPU 混合部署',
    link: '/products/cvm',
  },
  {
    icon: 'vpc',
    name: '私有网络',
    description: '隔离的虚拟网络环境，保障 GPU 通信安全',
    link: '/products/vpc',
  },
  {
    icon: 'k8s',
    name: '容器服务',
    description: 'GPU 加速的 K8s 集群，一键部署深度学习框架',
    link: '/products/tke',
  },
  {
    icon: 'storage',
    name: '对象存储',
    description: '高吞吐数据存取，适配大模型训练数据集',
    link: '/products/cos',
  },
  {
    icon: 'monitor',
    name: '云监控',
    description: 'GPU 利用率与显存实时监控，异常自动告警',
    link: '/products/monitor',
  },
];

export const cases = [
  {
    logo: 'ecommerce',
    name: '某头部电商',
    case: 'AI 推荐系统，日均处理 100TB 图像数据',
  },
  {
    logo: 'gaming',
    name: '某头部游戏厂商',
    case: '游戏渲染集群，支撑 500 万并发用户',
  },
  {
    logo: 'automotive',
    name: '某新能源车企',
    case: '自动驾驶模型训练，路测数据 10PB/月',
  },
  {
    logo: 'research',
    name: '某国家级实验室',
    case: '蛋白质结构预测，算力需求 10,000 GPU·时/天',
  },
];

export const scenarios = [
  {
    icon: 'ai',
    title: '深度学习训练',
    industries: ['AI研发', '科研机构'],
    value: '支持 TensorFlow/PyTorch 框架，训练速度提升 300%',
  },
  {
    icon: 'render',
    title: '3D图形渲染',
    industries: ['影视制作', '游戏开发'],
    value: 'Blender/Cinema 4D 专业级渲染，效率提升 50%',
  },
  {
    icon: 'compute',
    title: '科学计算',
    industries: ['生物医药', '气象预测'],
    value: '分子动力学/CFD 仿真，并行效率达 92%',
  },
  {
    icon: 'video',
    title: '视频处理',
    industries: ['短视频', '安防监控'],
    value: '4K/8K 实时转码，单卡支持 32 路并发',
  },
];

// --- New Sections Data ---

export const solutions = [
  {
    industry: 'AI人工智能',
    title: '大规模模型训练解决方案',
    description:
      '支持千亿参数模型训练，自动混合精度优化，分布式训练效率提升40%',
    features: ['自动梯度压缩', '跨节点通信优化', '断点续训保障'],
    case: {
      client: '某头部AI实验室',
      challenge: '千亿参数模型训练周期过长',
      solution: '部署128卡A100集群，优化通信拓扑',
      result: '训练时间从28天缩短至9天',
    },
  },
  {
    industry: '游戏开发',
    title: '实时渲染云游戏解决方案',
    description: '4K@60fps云游戏串流，端到端延迟<50ms，支持主流游戏引擎',
    features: ['动态码率调整', '输入预测补偿', '多地域边缘节点'],
    case: {
      client: '某3A游戏开发商',
      challenge: '高画质云游戏延迟问题',
      solution: '部署GPU编码集群，优化网络传输协议',
      result: '用户留存率提升35%',
    },
  },
  {
    industry: '影视制作',
    title: '4K影视后期渲染解决方案',
    description: '支持Maya/Blender/Houdini，单帧渲染速度提升8x，自动化任务调度',
    features: ['分布式渲染农场', '素材智能预加载', '版本自动管理'],
    case: {
      client: '某国际影视特效公司',
      challenge: '电影级特效渲染周期紧张',
      solution: '弹性扩容至200+ GPU节点，智能任务分片',
      result: '项目交付周期缩短60%',
    },
  },
];

export const pricing = {
  title: 'GPU实例价格表',
  description: '按量付费，单位：元/小时（中国大陆地域）',
  models: [
    {
      name: 'NVIDIA A100',
      vcpu: 64,
      memory: '512GB',
      gpu: '1×A100 80GB',
      price: 32.5,
      spot_price: 9.75,
    },
    {
      name: 'NVIDIA V100',
      vcpu: 32,
      memory: '256GB',
      gpu: '1×V100 32GB',
      price: 18.8,
      spot_price: 5.64,
    },
    {
      name: 'NVIDIA T4',
      vcpu: 16,
      memory: '128GB',
      gpu: '1×T4 16GB',
      price: 8.2,
      spot_price: 2.46,
    },
  ],
  comparison: {
    headers: ['型号', 'FP32性能', '显存带宽', '适用场景'],
    rows: [
      ['A100', '19.5 TFLOPS', '2.0 TB/s', '大规模训练'],
      ['V100', '14.0 TFLOPS', '0.9 TB/s', '中等规模训练'],
      ['T4', '8.1 TFLOPS', '0.3 TB/s', '推理/轻量训练'],
    ],
  },
};

export const enterprise = {
  title: '企业专属服务',
  description: '为大型企业提供定制化GPU云服务解决方案',
  services: [
    {
      icon: 'dedicated',
      title: '专属架构师',
      desc: '一对一技术架构咨询，7×24小时响应',
    },
    {
      icon: 'sla',
      title: '定制SLA保障',
      desc: '99.99%可用性承诺，故障快速通道',
    },
    {
      icon: 'discount',
      title: '阶梯定价',
      desc: '用量越大，单价越低，最高节省40%',
    },
  ],
  managerForm: {
    title: '预约专属客户经理',
    fields: [
      {
        name: 'company',
        label: '企业名称',
        placeholder: '请输入企业全称',
      },
      {
        name: 'contact',
        label: '联系人',
        placeholder: '请输入姓名',
      },
      {
        name: 'phone',
        label: '联系电话',
        placeholder: '请输入手机号',
      },
      {
        name: 'requirement',
        label: '需求描述',
        placeholder: '请输入具体需求',
        type: 'textarea',
      },
    ],
    submitText: '立即预约',
  },
};

export const marketplace = [
  {
    name: 'PyTorch深度学习镜像',
    version: '2.0-cuda11.7',
    description: '预装PyTorch 2.0、CUDA 11.7、cuDNN 8.5，优化A100性能',
    rating: 4.8,
    downloads: 12500,
    price: '免费',
    tags: ['AI', '深度学习', 'PyTorch'],
  },
  {
    name: 'Blender渲染镜像',
    version: '3.6-optix',
    description: 'Blender 3.6 + OptiX加速，支持A100 RT core，渲染速度提升3x',
    rating: 4.6,
    downloads: 8300,
    price: '免费',
    tags: ['渲染', '3D', '影视'],
  },
  {
    name: 'TensorRT推理镜像',
    version: '8.6-ga',
    description: 'TensorRT 8.6 + ONNX Runtime，优化推理延迟，吞吐量提升5x',
    rating: 4.9,
    downloads: 15200,
    price: '免费',
    tags: ['推理', 'AI', '高性能'],
  },
];

export const developers = {
  apiDocs: [
    {
      title: 'GPU实例管理API',
      description: '创建/停止/重启GPU实例，查询实例状态',
      endpoint: '/api/v1/gpu/instances',
      methods: ['GET', 'POST', 'PUT'],
    },
    {
      title: '监控数据API',
      description: '获取GPU利用率、显存使用率、网络IO等监控指标',
      endpoint: '/api/v1/gpu/monitoring',
      methods: ['GET'],
    },
  ],
  githubRepos: [
    {
      name: 'gpu-sdk-python',
      description: 'Python SDK for GPU instance management',
      stars: 1250,
      language: 'Python',
      url: 'https://github.com/cloudgpu/gpu-sdk-python',
    },
    {
      name: 'distributed-training-example',
      description: 'PyTorch distributed training example on A100 cluster',
      stars: 890,
      language: 'Python',
      url: 'https://github.com/cloudgpu/distributed-training-example',
    },
  ],
};

export const support = {
  ticketSystem: {
    title: '提交技术支持工单',
    categories: ['实例问题', '网络问题', '账单问题', '性能优化'],
    priorityLevels: [
      '紧急（1小时内响应）',
      '高（4小时内响应）',
      '中（8小时内响应）',
      '低（24小时内响应）',
    ],
    responseTime: {
      normal: '4小时内',
      vip: '30分钟内',
    },
  },
  slaGuarantees: [
    { metric: '服务可用性', standard: '99.9%', enterprise: '99.99%' },
    { metric: '故障响应', standard: '2小时', enterprise: '30分钟' },
    { metric: '数据持久性', standard: '99.9999%', enterprise: '99.99999%' },
  ],
  supportChannels: [
    { channel: '7×24小时热线', contact: '400-123-4567' },
    { channel: '在线客服', contact: '工作日 9:00-21:00' },
    { channel: '企业微信', contact: '添加企业微信客服' },
  ],
};

export const ecosystem = {
  title: '技术合作伙伴计划',
  description: '与GPU云服务共建技术生态，共享客户资源',
  tiers: [
    {
      level: '金牌合作伙伴',
      requirements: [
        '年技术合作金额≥100万元',
        '拥有5+认证工程师',
        '完成3+成功案例',
      ],
      benefits: ['30%佣金比例', '专属技术支持', '联合营销活动'],
      badgeColor: 'gold',
    },
    {
      level: '银牌合作伙伴',
      requirements: [
        '年技术合作金额≥50万元',
        '拥有3+认证工程师',
        '完成1+成功案例',
      ],
      benefits: ['20%佣金比例', '优先技术支持', '品牌露出机会'],
      badgeColor: 'silver',
    },
    {
      level: '铜牌合作伙伴',
      requirements: ['年技术合作金额≥10万元', '拥有1+认证工程师'],
      benefits: ['15%佣金比例', '基础技术支持', '产品培训'],
      badgeColor: 'bronze',
    },
  ],
  applicationForm: {
    fields: [
      {
        name: 'company',
        label: '公司名称',
        placeholder: '请输入公司全称',
      },
      {
        name: 'business',
        label: '主营业务',
        placeholder: '请输入主营业务',
      },
      {
        name: 'contact',
        label: '联系人',
        placeholder: '请输入姓名',
      },
      {
        name: 'phone',
        label: '联系电话',
        placeholder: '请输入手机号',
      },
    ],
    submitText: '申请合作',
  },
};

export const aboutUs = {
  whitePapers: [
    {
      title: 'A100 GPU集群性能优化白皮书',
      description: '深入分析大规模GPU集群通信优化技术，NCCL调优实践',
      pages: 45,
      downloadUrl: '/whitepapers/a100-optimization.pdf',
    },
    {
      title: '绿色计算：GPU能效比研究报告',
      description: '对比不同GPU架构能效比，探讨数据中心PUE优化方案',
      pages: 32,
      downloadUrl: '/whitepapers/green-computing.pdf',
    },
  ],
  socialResponsibility: [
    {
      title: '教育公益计划',
      description: '为100+高校提供免费GPU算力，支持AI教育研究',
      impact: '累计服务10,000+学生',
    },
    {
      title: '碳中和行动',
      description: 'GPU集群100%使用绿电，年度碳减排5,000吨',
      impact: '获得ISO14064认证',
    },
  ],
};

export const footerColumns = [
  {
    title: '产品',
    links: [
      { label: 'GPU 云服务器', href: '/gpu' },
      { label: '容器服务', href: '/tke' },
      { label: '云服务器', href: '/cvm' },
      { label: '对象存储', href: '/cos' },
    ],
  },
  {
    title: '解决方案',
    links: [
      { label: 'AI 训练与推理', href: '#' },
      { label: '图形渲染', href: '#' },
      { label: '科学计算', href: '#' },
      { label: '视频处理', href: '#' },
    ],
  },
  {
    title: '支持',
    links: [
      { label: '技术文档', href: '#' },
      { label: 'API 文档', href: '#' },
      { label: '常见问题', href: '#' },
      { label: '最佳实践', href: '#' },
    ],
  },
  {
    title: '关于我们',
    links: [
      { label: '公司介绍', href: '#' },
      { label: '联系我们', href: '#' },
      { label: '加入我们', href: '#' },
      { label: '合作伙伴', href: '#' },
    ],
  },
];

export const footerInfo = {
  phone: '400-XXX-XXXX',
  email: 'support@cloudgpu.com',
  workHours: '工作日 9:00 - 21:00',
  copyright: '© 2024 CloudGPU 版权所有',
  icp: '粤ICP备12345678号-1',
};
