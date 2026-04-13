window.APP_DATA = {
  "roles": [
    {
      "id": "sde",
      "name": "SDE / 后端",
      "desc": "数据库、Redis、计网、OS、并发、MQ、系统设计、Linux、JVM、编码模式"
    },
    {
      "id": "da",
      "name": "Data Analyst",
      "desc": "SQL、指标体系、AB Test、统计推断、Excel、BI、产品分析、业务案例"
    },
    {
      "id": "ds",
      "name": "Data Scientist",
      "desc": "统计、机器学习、特征工程、评估、实验、推荐搜索、因果与业务建模"
    },
    {
      "id": "de",
      "name": "Data Engineer",
      "desc": "SQL、数仓建模、ETL、Spark、Flink、Kafka、Airflow、数据质量、监控"
    },
    {
      "id": "ai-app",
      "name": "AI 应用开发",
      "desc": "Prompt、RAG、Agent、工具调用、Eval、安全、服务化、应用落地"
    },
    {
      "id": "ai-core",
      "name": "AI 算法 / 训练",
      "desc": "Transformer、Tokenization、SFT/LoRA、Preference、Eval、Inference、多模态"
    }
  ],
  "modules": {
    "sde": [
      {
        "id": "sde-db",
        "title": "数据库与索引",
        "summary": "从 B+ 树、覆盖索引、最左前缀到 MVCC、事务隔离、执行计划与 SQL 调优。",
        "search": [
          "mysql",
          "索引",
          "sql",
          "mvcc",
          "事务",
          "执行计划"
        ],
        "visual": [
          {
            "title": "存储层",
            "desc": "页、行、主键、二级索引、聚簇与回表关系。"
          },
          {
            "title": "优化器",
            "desc": "选择扫描方式、join 顺序、排序与临时表策略。"
          },
          {
            "title": "事务层",
            "desc": "undo log、redo log、锁、隔离级别、快照读 / 当前读。"
          }
        ],
        "concepts": [
          [
            "B+ 树",
            "为什么比红黑树更适合磁盘范围查询，叶子节点链表如何提高顺序扫描效率。"
          ],
          [
            "聚簇索引",
            "主键索引叶子页直接保存整行，二级索引保存键值 + 主键。"
          ],
          [
            "覆盖索引",
            "查询列全部在索引里，避免回表，是高频 SQL 调优点。"
          ],
          [
            "最左前缀",
            "联合索引命中要求从左往右连续使用。"
          ],
          [
            "索引失效",
            "函数、隐式类型转换、范围后列失效、低区分度等。"
          ],
          [
            "MVCC",
            "通过版本链和 Read View 实现快照读，减少读写冲突。"
          ],
          [
            "隔离级别",
            "RC / RR / Serializable 的现象差异与锁语义。"
          ],
          [
            "执行计划",
            "看 type、key、rows、extra，判断回表、filesort、temporary。"
          ]
        ],
        "qa": [
          [
            "为什么 InnoDB 选 B+ 树？",
            "核心是磁盘 IO 与范围查询。B+ 树更矮，页能容纳更多键，叶子天然有序，范围查和排序都更友好。"
          ],
          [
            "什么情况下会发生索引失效？",
            "常见是 where 对索引列做函数 / 计算、类型不匹配、like 以 % 开头、联合索引未满足前缀。"
          ]
        ],
        "checklist": [
          "回答 SQL 调优时先讲定位链路：慢 SQL → explain → 判断扫描行数 / 回表 / 排序 → 改索引 / 改 SQL。",
          "事务题不要只背定义，要讲读写场景、幻读与 next-key lock。",
          "索引题需要区分覆盖索引、回表、聚簇索引、二级索引。"
        ]
      },
      {
        "id": "sde-redis",
        "title": "Redis 与缓存",
        "summary": "数据结构、持久化、过期淘汰、缓存一致性、雪崩击穿穿透与分布式锁。",
        "search": [
          "redis",
          "缓存",
          "布隆过滤器",
          "持久化",
          "主从",
          "哨兵"
        ],
        "visual": [
          {
            "title": "命中路径",
            "desc": "请求 → 本地缓存 / Redis → DB，思考一致性与回源放大。"
          },
          {
            "title": "高可用",
            "desc": "主从复制、哨兵故障转移、Cluster 分片。"
          },
          {
            "title": "持久化",
            "desc": "RDB 快照、AOF 日志、混合持久化与恢复速度。"
          }
        ],
        "concepts": [
          [
            "String / Hash / List / Set / ZSet",
            "面试常问底层结构与业务选型。"
          ],
          [
            "过期策略",
            "惰性删除 + 定期删除。"
          ],
          [
            "淘汰策略",
            "allkeys-lru / volatile-ttl 等要结合场景说明。"
          ],
          [
            "缓存穿透",
            "请求不存在的数据，常用布隆过滤器与空值缓存。"
          ],
          [
            "缓存击穿",
            "热点 key 失效瞬间打 DB，常用互斥锁或逻辑过期。"
          ],
          [
            "缓存雪崩",
            "大批 key 同时失效，需错峰过期、限流、降级。"
          ],
          [
            "双写一致性",
            "先删缓存还是先写库，要结合延迟双删与订阅 binlog。"
          ],
          [
            "分布式锁",
            "SET NX EX + 唯一 value + Lua 解锁，回答边界和风险。"
          ]
        ],
        "qa": [
          [
            "如何保证缓存与数据库一致性？",
            "没有绝对强一致，工程上常用旁路缓存 + 删除缓存，关键链路可结合消息或订阅 binlog 修正。"
          ],
          [
            "Redis 为什么快？",
            "内存访问、单线程避免锁竞争、IO 多路复用、数据结构高效。"
          ]
        ],
        "checklist": [
          "高频回答要覆盖：穿透、击穿、雪崩、热点 key、big key。",
          "讲分布式锁时顺便提续期、主从切换和 Redlock 争议。"
        ]
      },
      {
        "id": "sde-network",
        "title": "计算机网络",
        "summary": "TCP/UDP、三次握手四次挥手、流量控制、拥塞控制、HTTP、HTTPS、WebSocket。",
        "search": [
          "tcp",
          "http",
          "https",
          "tls",
          "websocket"
        ],
        "visual": [
          {
            "title": "连接建立",
            "desc": "SYN → SYN-ACK → ACK，回答为什么不是两次。"
          },
          {
            "title": "可靠传输",
            "desc": "序号、确认、重传、滑动窗口、流控与拥塞控制。"
          },
          {
            "title": "应用层",
            "desc": "HTTP 头、状态码、缓存、HTTPS 证书和 TLS 握手。"
          }
        ],
        "concepts": [
          [
            "TCP 三次握手",
            "既要同步序号，又要确认双方收发能力。"
          ],
          [
            "TIME_WAIT",
            "确保最后 ACK 可重传、旧连接报文过期。"
          ],
          [
            "滑动窗口",
            "解决发送速率与接收能力匹配问题。"
          ],
          [
            "拥塞控制",
            "慢启动、拥塞避免、快重传、快恢复。"
          ],
          [
            "HTTP/1.1 vs HTTP/2",
            "长连接、头部压缩、多路复用。"
          ],
          [
            "HTTPS",
            "TLS 握手、证书、公私钥、会话密钥。"
          ],
          [
            "DNS",
            "递归查询、迭代查询、缓存、污染。"
          ],
          [
            "WebSocket",
            "持久双向通信，常见于实时消息。"
          ]
        ],
        "qa": [
          [
            "为什么要三次握手？",
            "两次无法确认对方的接收能力，也无法可靠同步初始序列号。"
          ],
          [
            "为什么四次挥手？",
            "TCP 全双工，关闭发送与确认关闭要分开。"
          ]
        ],
        "checklist": [
          "别只背流程，要讲丢包、重传、半连接、TIME_WAIT 过多怎么办。"
        ]
      },
      {
        "id": "sde-os",
        "title": "操作系统与并发",
        "summary": "进程线程、上下文切换、内存管理、死锁、锁、线程池、并发容器。",
        "search": [
          "线程",
          "进程",
          "死锁",
          "线程池",
          "锁"
        ],
        "visual": [
          {
            "title": "执行单元",
            "desc": "进程提供资源隔离，线程是调度基本单位。"
          },
          {
            "title": "同步",
            "desc": "互斥锁、读写锁、自旋锁、CAS。"
          },
          {
            "title": "调度",
            "desc": "线程池参数、拒绝策略、任务队列。"
          }
        ],
        "concepts": [
          [
            "进程 vs 线程",
            "资源隔离与创建切换成本。"
          ],
          [
            "用户态 / 内核态",
            "系统调用为何有成本。"
          ],
          [
            "死锁四条件",
            "互斥、占有且等待、不可剥夺、循环等待。"
          ],
          [
            "CAS",
            "乐观锁，注意 ABA 问题。"
          ],
          [
            "线程池",
            "core / max / queue / keepAlive / rejection。"
          ],
          [
            "内存分配",
            "堆、栈、虚拟内存、分页。"
          ],
          [
            "一致性问题",
            "可见性、有序性、原子性。"
          ],
          [
            "AQS",
            "很多并发组件的底层同步框架。"
          ]
        ],
        "qa": [
          [
            "线程池参数怎么配？",
            "要结合任务 CPU 密集还是 IO 密集、平均耗时、峰值流量和队列承压能力。"
          ],
          [
            "如何避免死锁？",
            "固定加锁顺序、超时机制、减少持锁时间、拆分资源。"
          ]
        ],
        "checklist": [
          "并发题多用场景回答，不要只报术语。",
          "如果岗位偏 Java，顺手讲 synchronized、ReentrantLock、volatile。"
        ]
      },
      {
        "id": "sde-system",
        "title": "消息队列与系统设计",
        "summary": "MQ 选型、削峰填谷、最终一致性、幂等、热点、限流、秒杀与设计题。",
        "search": [
          "mq",
          "系统设计",
          "幂等",
          "限流",
          "秒杀"
        ],
        "visual": [
          {
            "title": "异步解耦",
            "desc": "请求入口 → MQ → 下游消费者，平滑流量。"
          },
          {
            "title": "一致性",
            "desc": "本地消息表、事务消息、重试、幂等。"
          },
          {
            "title": "系统设计",
            "desc": "容量估算、瓶颈定位、读写分离、缓存、降级。"
          }
        ],
        "concepts": [
          [
            "幂等",
            "消费重复消息时不能重复扣款 / 发货。"
          ],
          [
            "顺序消息",
            "分区键设计与局部有序。"
          ],
          [
            "至少一次 / 至多一次 / 恰好一次",
            "不同语义下的代价。"
          ],
          [
            "削峰填谷",
            "活动流量用 MQ 平滑处理。"
          ],
          [
            "限流降级熔断",
            "高并发下保护系统。"
          ],
          [
            "秒杀设计",
            "预热、限流、库存扣减、防重、防刷。"
          ],
          [
            "容量估算",
            "QPS、峰值倍数、机器数、缓存命中率。"
          ],
          [
            "链路监控",
            "日志、指标、追踪与告警。"
          ]
        ],
        "qa": [
          [
            "如何保证消息不重复消费？",
            "生产端、Broker、消费端都可能重复，消费端必须基于业务主键幂等。"
          ],
          [
            "系统设计题先说什么？",
            "先澄清需求和指标，再画链路、估算容量、识别瓶颈和异常处理。"
          ]
        ],
        "checklist": [
          "设计题先需求、后架构、再瓶颈、最后异常与监控。"
        ]
      }
    ],
    "da": [
      {
        "id": "da-sql",
        "title": "SQL 与数据分析题",
        "summary": "Join、窗口函数、去重、漏斗、留存、TopN、复杂业务 SQL 拆解。",
        "search": [
          "sql",
          "窗口函数",
          "漏斗",
          "留存",
          "join"
        ],
        "visual": [
          {
            "title": "明细到指标",
            "desc": "事件表 / 订单表 / 用户表组合出核心指标。"
          },
          {
            "title": "分析套路",
            "desc": "先定义口径，再聚合，再拆维度，再检查偏差。"
          },
          {
            "title": "高频函数",
            "desc": "row_number、lag、sum over、case when。"
          }
        ],
        "concepts": [
          [
            "窗口函数",
            "解决组内排序、累计值、分位数、同期比较。"
          ],
          [
            "留存",
            "D1/D7/D30 留存口径要说清 cohort。"
          ],
          [
            "漏斗",
            "分步转化，注意去重粒度与顺序。"
          ],
          [
            "异常数据",
            "NULL、重复、口径切换、时区、埋点缺失。"
          ],
          [
            "Join 策略",
            "inner / left / anti join 以及多表 join 引起的重复扩张。"
          ],
          [
            "指标口径",
            "先给定义，再给计算方式，再说边界。"
          ]
        ],
        "qa": [
          [
            "写 SQL 前先想什么？",
            "先定义指标口径、时间范围、去重粒度，再决定表连接方式。"
          ],
          [
            "留存和回访怎么区分？",
            "留存是 cohort 用户在后续时间是否回到产品；回访更偏事件级别。"
          ]
        ],
        "checklist": [
          "SQL 面试不仅看语法，更看口径意识和业务理解。"
        ]
      },
      {
        "id": "da-stats",
        "title": "统计与实验设计",
        "summary": "假设检验、p 值、置信区间、功效、样本量、A/B 测试与偏差。",
        "search": [
          "ab",
          "p值",
          "置信区间",
          "样本量"
        ],
        "visual": [
          {
            "title": "实验流程",
            "desc": "目标 → 指标 → 分流 → 监控 → 显著性解释。"
          },
          {
            "title": "误差类型",
            "desc": "I 类错误、II 类错误、功效、MDE。"
          },
          {
            "title": "偏差来源",
            "desc": "样本污染、幸存者偏差、选择偏差。"
          }
        ],
        "concepts": [
          [
            "p 值",
            "不是原假设为真的概率。"
          ],
          [
            "置信区间",
            "比单独报 p 值更有解释力。"
          ],
          [
            "样本量",
            "由方差、MDE、显著性水平、功效决定。"
          ],
          [
            "SRM",
            "样本分流比例异常时实验直接不可信。"
          ],
          [
            "多重检验",
            "多指标多实验要控制假阳性。"
          ],
          [
            "CUPED",
            "利用协变量降方差提升实验灵敏度。"
          ]
        ],
        "qa": [
          [
            "A/B 测试结果显著就能上线吗？",
            "不一定，还要看业务影响、长期效果、风险指标和样本污染。"
          ],
          [
            "为什么会出现辛普森悖论？",
            "整体趋势与分组趋势相反，通常是混杂变量影响。"
          ]
        ],
        "checklist": [
          "回答实验题一定要提主指标、护栏指标、实验时长、流量分层。"
        ]
      },
      {
        "id": "da-product",
        "title": "指标体系与业务分析",
        "summary": "北极星指标、漏斗、分群、生命周期、增长分析、归因与复盘。",
        "search": [
          "指标体系",
          "业务分析",
          "增长",
          "归因"
        ],
        "visual": [
          {
            "title": "指标树",
            "desc": "北极星 → 一级指标 → 驱动因子 → 可执行动作。"
          },
          {
            "title": "业务拆解",
            "desc": "拉新、激活、留存、收入、口碑。"
          },
          {
            "title": "复盘",
            "desc": "变化发现 → 根因分析 → 验证 → 动作建议。"
          }
        ],
        "concepts": [
          [
            "北极星指标",
            "必须和长期价值强相关。"
          ],
          [
            "指标拆解",
            "避免只报 GMV 这类表层指标。"
          ],
          [
            "分群分析",
            "新老用户、渠道、地区、活跃度。"
          ],
          [
            "归因分析",
            "首触 / 末触 / 多点归因。"
          ],
          [
            "业务复盘",
            "数据异常要结合产品、运营、流量、外部事件。"
          ],
          [
            "因果意识",
            "相关不等于因果。"
          ]
        ],
        "qa": [
          [
            "指标突然下滑你怎么查？",
            "先排数据问题，再拆渠道 / 地区 / 人群 / 链路，最后找产品和运营变化。"
          ],
          [
            "什么是好指标？",
            "可解释、可行动、可稳定跟踪，还要和业务目标强相关。"
          ]
        ],
        "checklist": [
          "业务分析题常考结构化表达：现象、拆解、假设、验证、建议。"
        ]
      }
    ],
    "ds": [
      {
        "id": "ds-ml",
        "title": "机器学习基础",
        "summary": "偏差方差、正则化、树模型、线性模型、损失函数、交叉验证。",
        "search": [
          "机器学习",
          "xgboost",
          "logistic",
          "正则化"
        ],
        "visual": [
          {
            "title": "建模流程",
            "desc": "定义标签 → 特征 → 切分 → 训练 → 评估 → 上线。"
          },
          {
            "title": "泛化",
            "desc": "欠拟合、过拟合、交叉验证、正则化。"
          },
          {
            "title": "评估",
            "desc": "AUC、PR、F1、RMSE、业务指标。"
          }
        ],
        "concepts": [
          [
            "Logistic Regression",
            "线性可解释，输出概率。"
          ],
          [
            "树模型",
            "能处理非线性和特征交互，常用于表格数据。"
          ],
          [
            "L1/L2",
            "稀疏与权重收缩。"
          ],
          [
            "类别不平衡",
            "采样、加权、阈值调节。"
          ],
          [
            "特征泄露",
            "训练和线上分布不一致。"
          ],
          [
            "交叉验证",
            "更稳健估计泛化误差。"
          ]
        ],
        "qa": [
          [
            "为什么线上 AUC 下降？",
            "特征分布漂移、标签延迟、采样偏差、数据管道问题。"
          ],
          [
            "什么时候不用复杂模型？",
            "样本少、解释性要求高、上线成本高时，简单模型反而更优。"
          ]
        ],
        "checklist": [
          "DS 面试要会把模型能力和业务目标连起来讲。"
        ]
      },
      {
        "id": "ds-exp",
        "title": "实验、因果与评估",
        "summary": "uplift、DID、PSM、离线/在线评估、校准、模型监控。",
        "search": [
          "因果",
          "uplift",
          "校准",
          "监控"
        ],
        "visual": [
          {
            "title": "线上线下闭环",
            "desc": "离线指标只是起点，线上效果才决定价值。"
          },
          {
            "title": "因果推断",
            "desc": "避免把选择偏差当效果。"
          },
          {
            "title": "监控",
            "desc": "分布漂移、效果衰减、反馈回路。"
          }
        ],
        "concepts": [
          [
            "Calibration",
            "概率输出要和真实发生率一致。"
          ],
          [
            "DID",
            "双重差分适合前后变化比较。"
          ],
          [
            "PSM",
            "通过倾向得分匹配降低偏差。"
          ],
          [
            "Uplift Modeling",
            "预测处理带来的增量效果。"
          ],
          [
            "监控指标",
            "输入漂移、输出分布、延迟、业务损失。"
          ],
          [
            "反馈回路",
            "模型上线后会反过来影响数据分布。"
          ]
        ],
        "qa": [
          [
            "为什么离线好线上差？",
            "目标不一致、分布变化、反馈延迟、系统约束。"
          ],
          [
            "如何监控一个模型？",
            "监控输入、输出、标签回流、效果、异常和服务指标。"
          ]
        ],
        "checklist": [
          "评估题最好同时说统计指标和业务指标。"
        ]
      },
      {
        "id": "ds-recsys",
        "title": "推荐 / 搜索场景",
        "summary": "召回、粗排、精排、特征工程、负采样、冷启动、多目标优化。",
        "search": [
          "推荐",
          "召回",
          "排序",
          "冷启动"
        ],
        "visual": [
          {
            "title": "多阶段架构",
            "desc": "召回 → 粗排 → 精排 → 重排。"
          },
          {
            "title": "特征体系",
            "desc": "用户、物品、上下文、交互序列。"
          },
          {
            "title": "多目标",
            "desc": "CTR、CVR、时长、GMV、满意度。"
          }
        ],
        "concepts": [
          [
            "召回",
            "高覆盖低成本，典型有协同过滤、向量召回。"
          ],
          [
            "精排",
            "高精度排序，常用 DNN / GBDT。"
          ],
          [
            "冷启动",
            "新用户新物品需要规则与内容特征兜底。"
          ],
          [
            "负采样",
            "影响训练分布与线上效果。"
          ],
          [
            "多目标优化",
            "业务目标常互相冲突，需要权衡。"
          ],
          [
            "特征时效性",
            "离线特征和实时特征的平衡。"
          ]
        ],
        "qa": [
          [
            "推荐系统怎么设计？",
            "先讲链路分层，再讲目标函数、特征、评估和冷启动。"
          ],
          [
            "为什么重排层重要？",
            "它负责业务规则、安全、去重、多样性与探索。"
          ]
        ],
        "checklist": [
          "如果简历里有推荐/搜索项目，这块常被深挖。"
        ]
      }
    ],
    "de": [
      {
        "id": "de-warehouse",
        "title": "数仓建模与 ETL",
        "summary": "ODS、DWD、DWS、ADS、维度建模、拉链表、增量同步、质量校验。",
        "search": [
          "数仓",
          "建模",
          "拉链表",
          "etl"
        ],
        "visual": [
          {
            "title": "分层",
            "desc": "ODS → DWD → DWS → ADS，避免层次混乱。"
          },
          {
            "title": "建模",
            "desc": "事实表、维表、粒度、主题域。"
          },
          {
            "title": "增量",
            "desc": "CDC、分区、回刷、幂等。"
          }
        ],
        "concepts": [
          [
            "星型 / 雪花模型",
            "分析性能与范式取舍。"
          ],
          [
            "拉链表",
            "保存维度历史变化。"
          ],
          [
            "分区分桶",
            "提高扫描效率和并行度。"
          ],
          [
            "粒度设计",
            "先定最细粒度，再聚合。"
          ],
          [
            "血缘",
            "定位上游变更对下游影响。"
          ],
          [
            "数据质量",
            "完整性、一致性、唯一性、时效性。"
          ]
        ],
        "qa": [
          [
            "为什么要数仓分层？",
            "降低耦合、统一口径、提升复用和可维护性。"
          ],
          [
            "拉链表什么时候用？",
            "维度属性会变化且需要保留历史时。"
          ]
        ],
        "checklist": [
          "DE 面试很爱问口径统一、回刷补数、分区设计和数据质量。"
        ]
      },
      {
        "id": "de-engine",
        "title": "Spark / Flink / Kafka",
        "summary": "批流一体、窗口、状态、Checkpoint、消息顺序、Exactly-once。",
        "search": [
          "spark",
          "flink",
          "kafka",
          "checkpoint"
        ],
        "visual": [
          {
            "title": "Kafka",
            "desc": "生产 → 分区 → 消费，理解 offset 和消费组。"
          },
          {
            "title": "Flink",
            "desc": "状态、watermark、窗口、checkpoint。"
          },
          {
            "title": "Spark",
            "desc": "RDD / DataFrame、shuffle、cache、倾斜。"
          }
        ],
        "concepts": [
          [
            "Watermark",
            "处理乱序事件时间。"
          ],
          [
            "Checkpoint",
            "保证故障恢复。"
          ],
          [
            "数据倾斜",
            "热点 key 导致 task 慢。"
          ],
          [
            "Shuffle",
            "网络和磁盘开销大，是调优重点。"
          ],
          [
            "Exactly-once",
            "通常是端到端语义，不只看一个组件。"
          ],
          [
            "反压",
            "下游跟不上上游时的吞吐问题。"
          ]
        ],
        "qa": [
          [
            "Kafka 如何保证顺序？",
            "分区内有序，跨分区不保证。"
          ],
          [
            "Flink 状态怎么恢复？",
            "依赖 checkpoint / savepoint 和 state backend。"
          ]
        ],
        "checklist": [
          "讲调优时要提并行度、资源、倾斜、反压、延迟与吞吐。"
        ]
      },
      {
        "id": "de-monitor",
        "title": "调度、监控与稳定性",
        "summary": "Airflow、DAG、重试、告警、SLA、回溯、成本与平台化。",
        "search": [
          "airflow",
          "监控",
          "sla",
          "告警"
        ],
        "visual": [
          {
            "title": "任务编排",
            "desc": "DAG 依赖、重试、失败恢复。"
          },
          {
            "title": "稳定性",
            "desc": "SLA、告警、自动回滚、兜底。"
          },
          {
            "title": "平台化",
            "desc": "模板化任务、元数据、权限与成本。"
          }
        ],
        "concepts": [
          [
            "DAG",
            "任务依赖有向无环。"
          ],
          [
            "SLA",
            "任务必须在规定时间前产出。"
          ],
          [
            "幂等 ETL",
            "重复执行不产生脏数据。"
          ],
          [
            "回刷补数",
            "针对历史缺失与逻辑修复。"
          ],
          [
            "成本监控",
            "算力、存储、扫描量。"
          ],
          [
            "权限治理",
            "数据安全与分级。"
          ]
        ],
        "qa": [
          [
            "任务失败后怎么处理？",
            "先定恢复策略：自动重试、告警、回滚、人工介入。"
          ],
          [
            "如何做数据质量监控？",
            "建规则、阈值、异常分布监控和血缘定位。"
          ]
        ],
        "checklist": [
          "DE 不只问技术，还会看工程治理能力。"
        ]
      }
    ],
    "ai-app": [
      {
        "id": "aiapp-rag",
        "title": "RAG 与检索增强",
        "summary": "切块、召回、重排、引用、评测、知识更新、多轮问答与错误归因。",
        "search": [
          "rag",
          "检索",
          "重排",
          "mrr",
          "召回"
        ],
        "visual": [
          {
            "title": "索引阶段",
            "desc": "清洗 → chunk → embedding → index。"
          },
          {
            "title": "查询阶段",
            "desc": "query 改写 → 检索 → rerank → 生成。"
          },
          {
            "title": "评测阶段",
            "desc": "召回率、MRR、引用正确性、幻觉率。"
          }
        ],
        "concepts": [
          [
            "Chunking",
            "决定语义完整性与召回粒度。"
          ],
          [
            "Hybrid Search",
            "BM25 + Dense 常比单一路径更稳。"
          ],
          [
            "Rerank",
            "提升 Top-K 质量。"
          ],
          [
            "Context Window",
            "太长会稀释关键信息。"
          ],
          [
            "评测",
            "区分 retrieval quality 与 answer quality。"
          ],
          [
            "知识更新",
            "增量索引、失效数据清理。"
          ]
        ],
        "qa": [
          [
            "RAG 效果差先查哪？",
            "先拆 retrieval 再看 generation，避免一上来怪模型。"
          ],
          [
            "为什么需要 rerank？",
            "初次召回偏重覆盖，rerank 更关注相关性排序。"
          ]
        ],
        "checklist": [
          "RAG 面试高频是 chunk、embedding、rerank、评测、幻觉控制。"
        ]
      },
      {
        "id": "aiapp-agent",
        "title": "Agent 与工具调用",
        "summary": "工具注册、计划执行、ReAct、状态管理、失败恢复、安全边界。",
        "search": [
          "agent",
          "tool use",
          "function calling",
          "mcp"
        ],
        "visual": [
          {
            "title": "计划层",
            "desc": "任务拆解、工具选择、执行策略。"
          },
          {
            "title": "执行层",
            "desc": "函数调用、参数校验、重试与回滚。"
          },
          {
            "title": "记忆层",
            "desc": "短期状态、长期用户偏好、日志。"
          }
        ],
        "concepts": [
          [
            "ReAct",
            "边思考边行动，减少纯语言幻觉。"
          ],
          [
            "Function Calling",
            "结构化工具参数更稳定。"
          ],
          [
            "状态管理",
            "多轮任务需要保存中间结果。"
          ],
          [
            "Guardrails",
            "权限、注入攻击、敏感操作确认。"
          ],
          [
            "观测性",
            "日志、轨迹、工具命中率、失败原因。"
          ],
          [
            "Human in the Loop",
            "高风险任务加入人工确认。"
          ]
        ],
        "qa": [
          [
            "Agent 为什么容易不稳定？",
            "任务长链路、工具失败、状态漂移、提示词脆弱。"
          ],
          [
            "如何提高工具调用准确率？",
            "收紧 schema、加入例子、做 tool router 和失败回退。"
          ]
        ],
        "checklist": [
          "AI 应用开发常问怎样把模型能力变成稳定产品。"
        ]
      },
      {
        "id": "aiapp-eval",
        "title": "Prompt、评测与安全",
        "summary": "Prompt 框架、测试集、rubric、红队、拒答、安全策略与线上监控。",
        "search": [
          "prompt",
          "eval",
          "安全",
          "红队",
          "rubric"
        ],
        "visual": [
          {
            "title": "Prompt 设计",
            "desc": "角色、任务、约束、输出格式、few-shot。"
          },
          {
            "title": "评测",
            "desc": "golden set、rubric、pairwise、人工抽检。"
          },
          {
            "title": "安全",
            "desc": "越权、泄露、注入、违规内容。"
          }
        ],
        "concepts": [
          [
            "System Prompt",
            "决定角色边界与能力上限。"
          ],
          [
            "Few-shot",
            "能显著稳定输出格式和风格。"
          ],
          [
            "Rubric Evaluation",
            "对复杂回答做维度化评分。"
          ],
          [
            "Prompt Injection",
            "RAG / 工具场景尤其要防。"
          ],
          [
            "拒答策略",
            "既要安全也要避免过度拒答。"
          ],
          [
            "线上监控",
            "失败类型、反馈闭环、漂移。"
          ]
        ],
        "qa": [
          [
            "为什么通用大模型评分不稳？",
            "因为标准不固定、温和偏置、上下文敏感，常需要 rubric + 校准。"
          ],
          [
            "如何做应用安全？",
            "输入过滤、工具权限、输出审查、人工兜底。"
          ]
        ],
        "checklist": [
          "回答评测时一定强调测试集建设和误差分析。"
        ]
      }
    ],
    "ai-core": [
      {
        "id": "aicore-transformer",
        "title": "Transformer 与训练基础",
        "summary": "Attention、位置编码、归一化、残差、KV Cache、训练稳定性。",
        "search": [
          "transformer",
          "attention",
          "rope",
          "kv cache"
        ],
        "visual": [
          {
            "title": "输入层",
            "desc": "tokenization、embedding、position。"
          },
          {
            "title": "主干网络",
            "desc": "attention + FFN + residual + norm。"
          },
          {
            "title": "推理层",
            "desc": "KV cache、采样策略、吞吐与延迟。"
          }
        ],
        "concepts": [
          [
            "Scaled Dot-Product Attention",
            "点积后除以 sqrt(dk) 控制方差。"
          ],
          [
            "RoPE",
            "旋转位置编码，适合长上下文。"
          ],
          [
            "Pre-LN vs Post-LN",
            "训练稳定性不同。"
          ],
          [
            "KV Cache",
            "加速自回归推理。"
          ],
          [
            "Mask",
            "因果 mask 限制看未来。"
          ],
          [
            "GQA/MQA",
            "降低推理显存和带宽开销。"
          ]
        ],
        "qa": [
          [
            "为什么 attention 要除以 sqrt(dk)？",
            "避免维度高时点积过大导致 softmax 饱和。"
          ],
          [
            "RoPE 相比绝对位置编码优势是什么？",
            "更自然支持相对位置信息，长上下文泛化通常更好。"
          ]
        ],
        "checklist": [
          "AI 算法面试经常从一个公式追问到训练和推理实现。"
        ]
      },
      {
        "id": "aicore-ft",
        "title": "SFT / LoRA / Preference Optimization",
        "summary": "指令微调、LoRA、QLoRA、DPO、PPO、数据质量与对齐。",
        "search": [
          "sft",
          "lora",
          "dpo",
          "ppo",
          "qlora"
        ],
        "visual": [
          {
            "title": "SFT",
            "desc": "先学会任务格式与目标输出。"
          },
          {
            "title": "参数高效微调",
            "desc": "LoRA 在关键投影矩阵上插入低秩更新。"
          },
          {
            "title": "偏好优化",
            "desc": "根据偏好对比优化回答风格与质量。"
          }
        ],
        "concepts": [
          [
            "Instruction Tuning",
            "把基座模型迁移到特定任务风格。"
          ],
          [
            "LoRA",
            "低秩近似减少可训练参数。"
          ],
          [
            "QLoRA",
            "量化 + LoRA，在有限显存上微调。"
          ],
          [
            "DPO",
            "直接优化偏好对，不显式训练 reward model。"
          ],
          [
            "KL Regularization",
            "控制策略偏移。"
          ],
          [
            "数据质量",
            "比数据量更重要，尤其在对齐阶段。"
          ]
        ],
        "qa": [
          [
            "为什么 DPO 比 PPO 更容易落地？",
            "链路更简单，不需要在线采样和 reward/value 模型。"
          ],
          [
            "LoRA 一般插在哪？",
            "常见是 q_proj / v_proj，也可以扩到更多投影层。"
          ]
        ],
        "checklist": [
          "回答偏好优化时别忘了 reference model、beta、偏好数据构造。"
        ]
      },
      {
        "id": "aicore-infer",
        "title": "推理优化、多模态与评测",
        "summary": "量化、并行、吞吐、延迟、vLLM 思路、多模态对齐、基准与人工评测。",
        "search": [
          "推理优化",
          "量化",
          "多模态",
          "评测"
        ],
        "visual": [
          {
            "title": "性能",
            "desc": "prefill / decode 分离看延迟瓶颈。"
          },
          {
            "title": "量化",
            "desc": "INT8/4bit 取舍速度、显存与精度。"
          },
          {
            "title": "评测",
            "desc": "自动指标、人工评测、专项基准。"
          }
        ],
        "concepts": [
          [
            "Batching",
            "提高吞吐但会影响单请求延迟。"
          ],
          [
            "Quantization",
            "降低显存和带宽开销。"
          ],
          [
            "Tensor / Pipeline Parallel",
            "超大模型训练与推理并行。"
          ],
          [
            "多模态融合",
            "图像 / 文本编码对齐与 cross-attention。"
          ],
          [
            "Benchmark",
            "要分通识、推理、代码、安全、垂类。"
          ],
          [
            "LLM-as-a-Judge",
            "方便但要校准偏差和稳定性。"
          ]
        ],
        "qa": [
          [
            "推理慢先查哪里？",
            "分 prefill / decode，再查显存带宽、KV cache、batching、并发。"
          ],
          [
            "评测怎么做更稳？",
            "自动指标 + rubric + 人工抽检 + 误差分析组合。"
          ]
        ],
        "checklist": [
          "训练岗面试常追问性能优化和评测闭环。"
        ]
      }
    ]
  },
  "interviewBank": {
    "sde": [
      {
        "q": "MySQL 联合索引为什么要满足最左前缀？如果 where 条件跳过了中间列会怎样？",
        "keywords": [
          "联合索引",
          "最左前缀",
          "B+树",
          "有序",
          "范围",
          "失效"
        ]
      },
      {
        "q": "Redis 缓存击穿和雪崩有什么区别？你会分别怎么处理？",
        "keywords": [
          "热点key",
          "互斥锁",
          "逻辑过期",
          "错峰过期",
          "限流",
          "降级"
        ]
      },
      {
        "q": "请你讲一下 TCP 三次握手和四次挥手，并补充 TIME_WAIT 的意义。",
        "keywords": [
          "序列号",
          "确认",
          "接收能力",
          "TIME_WAIT",
          "重传",
          "旧报文"
        ]
      },
      {
        "q": "设计一个高并发秒杀系统，你会怎么做容量估算和链路保护？",
        "keywords": [
          "限流",
          "库存",
          "MQ",
          "幂等",
          "缓存",
          "降级"
        ]
      },
      {
        "q": "线程池参数如何设置？CPU 密集和 IO 密集场景有什么不同？",
        "keywords": [
          "core",
          "max",
          "queue",
          "拒绝策略",
          "CPU密集",
          "IO密集"
        ]
      }
    ],
    "da": [
      {
        "q": "如果产品次日留存下滑 8%，你会如何快速定位问题？",
        "keywords": [
          "数据质量",
          "口径",
          "拆维度",
          "渠道",
          "人群",
          "链路"
        ]
      },
      {
        "q": "A/B 测试里 p 值显著但主指标提升很小，你会怎么判断要不要上线？",
        "keywords": [
          "业务价值",
          "置信区间",
          "MDE",
          "护栏指标",
          "长期效果",
          "样本量"
        ]
      },
      {
        "q": "请解释窗口函数和 group by 的区别，并给一个典型分析场景。",
        "keywords": [
          "组内排序",
          "累计",
          "保留明细",
          "row_number",
          "sum over"
        ]
      },
      {
        "q": "什么是辛普森悖论？在业务分析里会如何避免误判？",
        "keywords": [
          "分组",
          "混杂变量",
          "分层分析",
          "因果",
          "整体与局部"
        ]
      },
      {
        "q": "如何设计一个内容平台的指标体系？",
        "keywords": [
          "北极星",
          "指标树",
          "拉新",
          "留存",
          "收入",
          "满意度"
        ]
      }
    ],
    "ds": [
      {
        "q": "线上模型 AUC 下降了，但离线回放还不错，你会怎么排查？",
        "keywords": [
          "分布漂移",
          "特征泄露",
          "标签延迟",
          "采样偏差",
          "线上线下不一致"
        ]
      },
      {
        "q": "XGBoost 为什么在表格数据场景很强？它的主要优缺点是什么？",
        "keywords": [
          "非线性",
          "特征交互",
          "缺失值",
          "可解释性",
          "调参",
          "过拟合"
        ]
      },
      {
        "q": "请讲一下推荐系统召回、粗排、精排、重排各层职责。",
        "keywords": [
          "覆盖",
          "排序",
          "多样性",
          "业务规则",
          "冷启动",
          "吞吐"
        ]
      },
      {
        "q": "什么时候你会考虑做 uplift modeling，而不是普通分类？",
        "keywords": [
          "增量效果",
          "处理组",
          "对照组",
          "因果",
          "营销"
        ]
      },
      {
        "q": "校准为什么重要？AUC 高但校准差会有什么问题？",
        "keywords": [
          "概率输出",
          "真实发生率",
          "阈值",
          "资源分配",
          "业务决策"
        ]
      }
    ],
    "de": [
      {
        "q": "为什么数仓要做 ODS、DWD、DWS、ADS 分层？",
        "keywords": [
          "口径统一",
          "解耦",
          "复用",
          "治理",
          "可维护"
        ]
      },
      {
        "q": "Kafka 如何保证消息顺序？Exactly-once 真的是绝对不重不漏吗？",
        "keywords": [
          "分区",
          "offset",
          "幂等",
          "事务",
          "端到端"
        ]
      },
      {
        "q": "Flink 的 watermark 是做什么的？为什么会有迟到数据问题？",
        "keywords": [
          "事件时间",
          "乱序",
          "窗口",
          "迟到",
          "状态"
        ]
      },
      {
        "q": "补数和回刷会带来哪些风险？如何保证幂等？",
        "keywords": [
          "历史数据",
          "重复写入",
          "分区覆盖",
          "主键",
          "校验"
        ]
      },
      {
        "q": "如何定位一个 Spark 作业性能差的根因？",
        "keywords": [
          "shuffle",
          "数据倾斜",
          "并行度",
          "内存",
          "cache",
          "stage"
        ]
      }
    ],
    "ai-app": [
      {
        "q": "RAG 效果不好时，你会如何拆分问题并做评测？",
        "keywords": [
          "retrieval",
          "generation",
          "MRR",
          "召回率",
          "rerank",
          "误差分析"
        ]
      },
      {
        "q": "为什么很多 Agent 产品上线后稳定性不佳？",
        "keywords": [
          "状态管理",
          "工具失败",
          "长链路",
          "提示词脆弱",
          "fallback",
          "监控"
        ]
      },
      {
        "q": "如何设计一个更稳定的 Prompt 模板？",
        "keywords": [
          "角色",
          "任务",
          "约束",
          "few-shot",
          "输出格式",
          "防注入"
        ]
      },
      {
        "q": "通用大模型做评分有什么问题？你会怎么校准？",
        "keywords": [
          "温和偏置",
          "不稳定",
          "rubric",
          "人工抽检",
          "pairwise",
          "基准集"
        ]
      },
      {
        "q": "如果一个 AI 客服要调用退款接口，你会怎么做安全防护？",
        "keywords": [
          "权限",
          "确认",
          "审计",
          "越权",
          "敏感操作",
          "人工兜底"
        ]
      }
    ],
    "ai-core": [
      {
        "q": "为什么 attention 计算里要除以 sqrt(dk)？",
        "keywords": [
          "方差",
          "softmax饱和",
          "维度",
          "梯度"
        ]
      },
      {
        "q": "请比较 SFT、LoRA、QLoRA、DPO 的适用场景。",
        "keywords": [
          "参数高效",
          "显存",
          "偏好优化",
          "对齐",
          "训练成本"
        ]
      },
      {
        "q": "KV Cache 为什么能加速推理？它的代价是什么？",
        "keywords": [
          "重复计算",
          "显存",
          "带宽",
          "自回归"
        ]
      },
      {
        "q": "为什么说评测比训练更难？你会怎么做评测体系？",
        "keywords": [
          "基准",
          "人工评测",
          "rubric",
          "专项集",
          "线上闭环"
        ]
      },
      {
        "q": "推理优化要从哪些维度看？",
        "keywords": [
          "prefill",
          "decode",
          "吞吐",
          "延迟",
          "batching",
          "量化"
        ]
      }
    ]
  },
  "codingQuestions": [
    {
      "id": 1,
      "title": "Valid Palindrome",
      "pattern": "双指针",
      "difficulty": "Easy",
      "statement": "请完成题目：Valid Palindrome。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 2,
      "title": "Move Zeroes",
      "pattern": "双指针",
      "difficulty": "Easy",
      "statement": "请完成题目：Move Zeroes。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 3,
      "title": "Container With Most Water",
      "pattern": "双指针",
      "difficulty": "Easy",
      "statement": "请完成题目：Container With Most Water。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 4,
      "title": "Two Sum II",
      "pattern": "双指针",
      "difficulty": "Easy",
      "statement": "请完成题目：Two Sum II。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 5,
      "title": "3Sum",
      "pattern": "双指针",
      "difficulty": "Easy",
      "statement": "请完成题目：3Sum。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 6,
      "title": "Trapping Rain Water",
      "pattern": "双指针",
      "difficulty": "Easy",
      "statement": "请完成题目：Trapping Rain Water。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 7,
      "title": "Longest Substring Without Repeating Characters",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Longest Substring Without Repeating Characters。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 8,
      "title": "Minimum Window Substring",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Minimum Window Substring。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 9,
      "title": "Permutation in String",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Permutation in String。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 10,
      "title": "Find All Anagrams in a String",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Find All Anagrams in a String。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 11,
      "title": "Longest Repeating Character Replacement",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Longest Repeating Character Replacement。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 12,
      "title": "Subarray Product Less Than K",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Subarray Product Less Than K。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 13,
      "title": "Two Sum",
      "pattern": "哈希表",
      "difficulty": "Easy",
      "statement": "请完成题目：Two Sum。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 14,
      "title": "Group Anagrams",
      "pattern": "哈希表",
      "difficulty": "Easy",
      "statement": "请完成题目：Group Anagrams。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 15,
      "title": "Valid Anagram",
      "pattern": "哈希表",
      "difficulty": "Easy",
      "statement": "请完成题目：Valid Anagram。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 16,
      "title": "Longest Consecutive Sequence",
      "pattern": "哈希表",
      "difficulty": "Easy",
      "statement": "请完成题目：Longest Consecutive Sequence。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 17,
      "title": "Top K Frequent Elements",
      "pattern": "哈希表",
      "difficulty": "Easy",
      "statement": "请完成题目：Top K Frequent Elements。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 18,
      "title": "Contains Duplicate",
      "pattern": "哈希表",
      "difficulty": "Easy",
      "statement": "请完成题目：Contains Duplicate。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 19,
      "title": "Valid Parentheses",
      "pattern": "栈",
      "difficulty": "Easy",
      "statement": "请完成题目：Valid Parentheses。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 20,
      "title": "Min Stack",
      "pattern": "栈",
      "difficulty": "Medium",
      "statement": "请完成题目：Min Stack。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 21,
      "title": "Daily Temperatures",
      "pattern": "栈",
      "difficulty": "Medium",
      "statement": "请完成题目：Daily Temperatures。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 22,
      "title": "Evaluate Reverse Polish Notation",
      "pattern": "栈",
      "difficulty": "Medium",
      "statement": "请完成题目：Evaluate Reverse Polish Notation。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 23,
      "title": "Largest Rectangle in Histogram",
      "pattern": "栈",
      "difficulty": "Medium",
      "statement": "请完成题目：Largest Rectangle in Histogram。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 24,
      "title": "Decode String",
      "pattern": "栈",
      "difficulty": "Medium",
      "statement": "请完成题目：Decode String。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 25,
      "title": "Binary Search",
      "pattern": "二分查找",
      "difficulty": "Easy",
      "statement": "请完成题目：Binary Search。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 26,
      "title": "Search in Rotated Sorted Array",
      "pattern": "二分查找",
      "difficulty": "Medium",
      "statement": "请完成题目：Search in Rotated Sorted Array。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 27,
      "title": "Find Minimum in Rotated Sorted Array",
      "pattern": "二分查找",
      "difficulty": "Medium",
      "statement": "请完成题目：Find Minimum in Rotated Sorted Array。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 28,
      "title": "Median of Two Sorted Arrays",
      "pattern": "二分查找",
      "difficulty": "Hard",
      "statement": "请完成题目：Median of Two Sorted Arrays。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 29,
      "title": "Koko Eating Bananas",
      "pattern": "二分查找",
      "difficulty": "Medium",
      "statement": "请完成题目：Koko Eating Bananas。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 30,
      "title": "Time Based Key-Value Store",
      "pattern": "二分查找",
      "difficulty": "Medium",
      "statement": "请完成题目：Time Based Key-Value Store。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 31,
      "title": "Reverse Linked List",
      "pattern": "链表",
      "difficulty": "Medium",
      "statement": "请完成题目：Reverse Linked List。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 32,
      "title": "Merge Two Sorted Lists",
      "pattern": "链表",
      "difficulty": "Medium",
      "statement": "请完成题目：Merge Two Sorted Lists。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 33,
      "title": "Reorder List",
      "pattern": "链表",
      "difficulty": "Medium",
      "statement": "请完成题目：Reorder List。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 34,
      "title": "Remove Nth Node From End of List",
      "pattern": "链表",
      "difficulty": "Medium",
      "statement": "请完成题目：Remove Nth Node From End of List。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 35,
      "title": "Linked List Cycle",
      "pattern": "链表",
      "difficulty": "Medium",
      "statement": "请完成题目：Linked List Cycle。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 36,
      "title": "LRU Cache",
      "pattern": "链表",
      "difficulty": "Medium",
      "statement": "请完成题目：LRU Cache。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 37,
      "title": "Maximum Depth of Binary Tree",
      "pattern": "树",
      "difficulty": "Medium",
      "statement": "请完成题目：Maximum Depth of Binary Tree。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 38,
      "title": "Same Tree",
      "pattern": "树",
      "difficulty": "Easy",
      "statement": "请完成题目：Same Tree。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 39,
      "title": "Invert Binary Tree",
      "pattern": "树",
      "difficulty": "Easy",
      "statement": "请完成题目：Invert Binary Tree。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 40,
      "title": "Binary Tree Level Order Traversal",
      "pattern": "树",
      "difficulty": "Medium",
      "statement": "请完成题目：Binary Tree Level Order Traversal。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 41,
      "title": "Validate Binary Search Tree",
      "pattern": "树",
      "difficulty": "Easy",
      "statement": "请完成题目：Validate Binary Search Tree。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 42,
      "title": "Lowest Common Ancestor of a BST",
      "pattern": "树",
      "difficulty": "Medium",
      "statement": "请完成题目：Lowest Common Ancestor of a BST。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 43,
      "title": "Number of Islands",
      "pattern": "图",
      "difficulty": "Medium",
      "statement": "请完成题目：Number of Islands。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 44,
      "title": "Clone Graph",
      "pattern": "图",
      "difficulty": "Medium",
      "statement": "请完成题目：Clone Graph。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 45,
      "title": "Course Schedule",
      "pattern": "图",
      "difficulty": "Medium",
      "statement": "请完成题目：Course Schedule。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 46,
      "title": "Pacific Atlantic Water Flow",
      "pattern": "图",
      "difficulty": "Medium",
      "statement": "请完成题目：Pacific Atlantic Water Flow。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 47,
      "title": "Word Ladder",
      "pattern": "图",
      "difficulty": "Hard",
      "statement": "请完成题目：Word Ladder。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 48,
      "title": "Alien Dictionary",
      "pattern": "图",
      "difficulty": "Hard",
      "statement": "请完成题目：Alien Dictionary。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 49,
      "title": "Subsets",
      "pattern": "回溯",
      "difficulty": "Medium",
      "statement": "请完成题目：Subsets。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 50,
      "title": "Permutations",
      "pattern": "回溯",
      "difficulty": "Medium",
      "statement": "请完成题目：Permutations。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 51,
      "title": "Combination Sum",
      "pattern": "回溯",
      "difficulty": "Medium",
      "statement": "请完成题目：Combination Sum。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 52,
      "title": "Word Search",
      "pattern": "回溯",
      "difficulty": "Medium",
      "statement": "请完成题目：Word Search。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 53,
      "title": "Palindrome Partitioning",
      "pattern": "回溯",
      "difficulty": "Medium",
      "statement": "请完成题目：Palindrome Partitioning。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 54,
      "title": "N-Queens",
      "pattern": "回溯",
      "difficulty": "Hard",
      "statement": "请完成题目：N-Queens。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 55,
      "title": "Climbing Stairs",
      "pattern": "动态规划",
      "difficulty": "Medium",
      "statement": "请完成题目：Climbing Stairs。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 56,
      "title": "House Robber",
      "pattern": "动态规划",
      "difficulty": "Medium",
      "statement": "请完成题目：House Robber。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 57,
      "title": "Coin Change",
      "pattern": "动态规划",
      "difficulty": "Medium",
      "statement": "请完成题目：Coin Change。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 58,
      "title": "Longest Increasing Subsequence",
      "pattern": "动态规划",
      "difficulty": "Medium",
      "statement": "请完成题目：Longest Increasing Subsequence。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 59,
      "title": "Decode Ways",
      "pattern": "动态规划",
      "difficulty": "Medium",
      "statement": "请完成题目：Decode Ways。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 60,
      "title": "Edit Distance",
      "pattern": "动态规划",
      "difficulty": "Hard",
      "statement": "请完成题目：Edit Distance。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 61,
      "title": "Merge Intervals",
      "pattern": "区间",
      "difficulty": "Medium",
      "statement": "请完成题目：Merge Intervals。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 62,
      "title": "Insert Interval",
      "pattern": "区间",
      "difficulty": "Medium",
      "statement": "请完成题目：Insert Interval。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 63,
      "title": "Meeting Rooms",
      "pattern": "区间",
      "difficulty": "Medium",
      "statement": "请完成题目：Meeting Rooms。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 64,
      "title": "Meeting Rooms II",
      "pattern": "区间",
      "difficulty": "Medium",
      "statement": "请完成题目：Meeting Rooms II。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 65,
      "title": "Non-overlapping Intervals",
      "pattern": "区间",
      "difficulty": "Medium",
      "statement": "请完成题目：Non-overlapping Intervals。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 66,
      "title": "Minimum Number of Arrows to Burst Balloons",
      "pattern": "区间",
      "difficulty": "Medium",
      "statement": "请完成题目：Minimum Number of Arrows to Burst Balloons。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 67,
      "title": "Kth Largest Element in an Array",
      "pattern": "堆 / 优先队列",
      "difficulty": "Medium",
      "statement": "请完成题目：Kth Largest Element in an Array。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 68,
      "title": "Merge K Sorted Lists",
      "pattern": "堆 / 优先队列",
      "difficulty": "Medium",
      "statement": "请完成题目：Merge K Sorted Lists。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 69,
      "title": "Task Scheduler",
      "pattern": "堆 / 优先队列",
      "difficulty": "Medium",
      "statement": "请完成题目：Task Scheduler。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 70,
      "title": "Find Median from Data Stream",
      "pattern": "堆 / 优先队列",
      "difficulty": "Hard",
      "statement": "请完成题目：Find Median from Data Stream。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 71,
      "title": "Top K Frequent Words",
      "pattern": "堆 / 优先队列",
      "difficulty": "Medium",
      "statement": "请完成题目：Top K Frequent Words。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 72,
      "title": "IPO",
      "pattern": "堆 / 优先队列",
      "difficulty": "Hard",
      "statement": "请完成题目：IPO。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 73,
      "title": "Subarray Sum Equals K",
      "pattern": "前缀和",
      "difficulty": "Medium",
      "statement": "请完成题目：Subarray Sum Equals K。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 74,
      "title": "Range Sum Query - Immutable",
      "pattern": "前缀和",
      "difficulty": "Medium",
      "statement": "请完成题目：Range Sum Query - Immutable。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 75,
      "title": "Continuous Subarray Sum",
      "pattern": "前缀和",
      "difficulty": "Medium",
      "statement": "请完成题目：Continuous Subarray Sum。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 76,
      "title": "Product of Array Except Self",
      "pattern": "前缀和",
      "difficulty": "Medium",
      "statement": "请完成题目：Product of Array Except Self。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 77,
      "title": "Find Pivot Index",
      "pattern": "前缀和",
      "difficulty": "Medium",
      "statement": "请完成题目：Find Pivot Index。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 78,
      "title": "Maximum Size Subarray Sum Equals k",
      "pattern": "前缀和",
      "difficulty": "Medium",
      "statement": "请完成题目：Maximum Size Subarray Sum Equals k。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 79,
      "title": "Single Number",
      "pattern": "位运算",
      "difficulty": "Easy",
      "statement": "请完成题目：Single Number。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 80,
      "title": "Number of 1 Bits",
      "pattern": "位运算",
      "difficulty": "Easy",
      "statement": "请完成题目：Number of 1 Bits。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 81,
      "title": "Counting Bits",
      "pattern": "位运算",
      "difficulty": "Easy",
      "statement": "请完成题目：Counting Bits。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 82,
      "title": "Reverse Bits",
      "pattern": "位运算",
      "difficulty": "Easy",
      "statement": "请完成题目：Reverse Bits。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 83,
      "title": "Missing Number",
      "pattern": "位运算",
      "difficulty": "Easy",
      "statement": "请完成题目：Missing Number。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 84,
      "title": "Sum of Two Integers",
      "pattern": "位运算",
      "difficulty": "Easy",
      "statement": "请完成题目：Sum of Two Integers。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 85,
      "title": "Implement Trie",
      "pattern": "设计",
      "difficulty": "Medium",
      "statement": "请完成题目：Implement Trie。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 86,
      "title": "Design Add and Search Words Data Structure",
      "pattern": "设计",
      "difficulty": "Medium",
      "statement": "请完成题目：Design Add and Search Words Data Structure。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 87,
      "title": "Design Twitter",
      "pattern": "设计",
      "difficulty": "Medium",
      "statement": "请完成题目：Design Twitter。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 88,
      "title": "Insert Delete GetRandom O(1)",
      "pattern": "设计",
      "difficulty": "Medium",
      "statement": "请完成题目：Insert Delete GetRandom O(1)。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 89,
      "title": "TinyURL",
      "pattern": "设计",
      "difficulty": "Medium",
      "statement": "请完成题目：TinyURL。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 90,
      "title": "Random Pick with Weight",
      "pattern": "设计",
      "difficulty": "Medium",
      "statement": "请完成题目：Random Pick with Weight。优先给出时间复杂度与空间复杂度，再实现解法。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 91,
      "title": "Max Consecutive Ones III",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Max Consecutive Ones III。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 92,
      "title": "Sliding Window Maximum",
      "pattern": "哈希表",
      "difficulty": "Medium",
      "statement": "请完成题目：Sliding Window Maximum。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 93,
      "title": "Longest Mountain in Array",
      "pattern": "栈",
      "difficulty": "Medium",
      "statement": "请完成题目：Longest Mountain in Array。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 94,
      "title": "Best Time to Buy and Sell Stock",
      "pattern": "二分查找",
      "difficulty": "Medium",
      "statement": "请完成题目：Best Time to Buy and Sell Stock。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 95,
      "title": "Best Time to Buy and Sell Stock II",
      "pattern": "链表",
      "difficulty": "Medium",
      "statement": "请完成题目：Best Time to Buy and Sell Stock II。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 96,
      "title": "Jump Game",
      "pattern": "树",
      "difficulty": "Medium",
      "statement": "请完成题目：Jump Game。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 97,
      "title": "Jump Game II",
      "pattern": "图",
      "difficulty": "Medium",
      "statement": "请完成题目：Jump Game II。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 98,
      "title": "Gas Station",
      "pattern": "回溯",
      "difficulty": "Medium",
      "statement": "请完成题目：Gas Station。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 99,
      "title": "Candy",
      "pattern": "动态规划",
      "difficulty": "Medium",
      "statement": "请完成题目：Candy。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 100,
      "title": "Rotate Image",
      "pattern": "区间",
      "difficulty": "Medium",
      "statement": "请完成题目：Rotate Image。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 101,
      "title": "Spiral Matrix",
      "pattern": "堆 / 优先队列",
      "difficulty": "Medium",
      "statement": "请完成题目：Spiral Matrix。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 102,
      "title": "Set Matrix Zeroes",
      "pattern": "前缀和",
      "difficulty": "Medium",
      "statement": "请完成题目：Set Matrix Zeroes。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 103,
      "title": "Sort Colors",
      "pattern": "位运算",
      "difficulty": "Medium",
      "statement": "请完成题目：Sort Colors。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 104,
      "title": "Find Duplicate Number",
      "pattern": "设计",
      "difficulty": "Medium",
      "statement": "请完成题目：Find Duplicate Number。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 105,
      "title": "Linked List Cycle II",
      "pattern": "双指针",
      "difficulty": "Medium",
      "statement": "请完成题目：Linked List Cycle II。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 106,
      "title": "Copy List with Random Pointer",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Copy List with Random Pointer。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 107,
      "title": "Binary Tree Right Side View",
      "pattern": "哈希表",
      "difficulty": "Medium",
      "statement": "请完成题目：Binary Tree Right Side View。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 108,
      "title": "Serialize and Deserialize Binary Tree",
      "pattern": "栈",
      "difficulty": "Medium",
      "statement": "请完成题目：Serialize and Deserialize Binary Tree。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 109,
      "title": "Construct Binary Tree from Preorder and Inorder Traversal",
      "pattern": "二分查找",
      "difficulty": "Medium",
      "statement": "请完成题目：Construct Binary Tree from Preorder and Inorder Traversal。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 110,
      "title": "Diameter of Binary Tree",
      "pattern": "链表",
      "difficulty": "Medium",
      "statement": "请完成题目：Diameter of Binary Tree。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 111,
      "title": "Balanced Binary Tree",
      "pattern": "树",
      "difficulty": "Medium",
      "statement": "请完成题目：Balanced Binary Tree。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 112,
      "title": "Path Sum III",
      "pattern": "图",
      "difficulty": "Medium",
      "statement": "请完成题目：Path Sum III。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 113,
      "title": "Kth Smallest Element in a BST",
      "pattern": "回溯",
      "difficulty": "Medium",
      "statement": "请完成题目：Kth Smallest Element in a BST。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 114,
      "title": "Binary Tree Maximum Path Sum",
      "pattern": "动态规划",
      "difficulty": "Medium",
      "statement": "请完成题目：Binary Tree Maximum Path Sum。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 115,
      "title": "Surrounded Regions",
      "pattern": "区间",
      "difficulty": "Medium",
      "statement": "请完成题目：Surrounded Regions。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 116,
      "title": "Rotting Oranges",
      "pattern": "堆 / 优先队列",
      "difficulty": "Medium",
      "statement": "请完成题目：Rotting Oranges。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 117,
      "title": "Walls and Gates",
      "pattern": "前缀和",
      "difficulty": "Medium",
      "statement": "请完成题目：Walls and Gates。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 118,
      "title": "Minimum Height Trees",
      "pattern": "位运算",
      "difficulty": "Medium",
      "statement": "请完成题目：Minimum Height Trees。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 119,
      "title": "Network Delay Time",
      "pattern": "设计",
      "difficulty": "Medium",
      "statement": "请完成题目：Network Delay Time。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 120,
      "title": "Cheapest Flights Within K Stops",
      "pattern": "双指针",
      "difficulty": "Medium",
      "statement": "请完成题目：Cheapest Flights Within K Stops。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 121,
      "title": "Accounts Merge",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Accounts Merge。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 122,
      "title": "Redundant Connection",
      "pattern": "哈希表",
      "difficulty": "Medium",
      "statement": "请完成题目：Redundant Connection。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 123,
      "title": "Word Break",
      "pattern": "栈",
      "difficulty": "Medium",
      "statement": "请完成题目：Word Break。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 124,
      "title": "Partition Equal Subset Sum",
      "pattern": "二分查找",
      "difficulty": "Medium",
      "statement": "请完成题目：Partition Equal Subset Sum。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 125,
      "title": "Maximum Product Subarray",
      "pattern": "链表",
      "difficulty": "Medium",
      "statement": "请完成题目：Maximum Product Subarray。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 126,
      "title": "Longest Common Subsequence",
      "pattern": "树",
      "difficulty": "Medium",
      "statement": "请完成题目：Longest Common Subsequence。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 127,
      "title": "Burst Balloons",
      "pattern": "图",
      "difficulty": "Hard",
      "statement": "请完成题目：Burst Balloons。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 128,
      "title": "Target Sum",
      "pattern": "回溯",
      "difficulty": "Medium",
      "statement": "请完成题目：Target Sum。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 129,
      "title": "Unique Paths",
      "pattern": "动态规划",
      "difficulty": "Medium",
      "statement": "请完成题目：Unique Paths。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 130,
      "title": "Distinct Subsequences",
      "pattern": "区间",
      "difficulty": "Medium",
      "statement": "请完成题目：Distinct Subsequences。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 131,
      "title": "Longest Palindromic Substring",
      "pattern": "堆 / 优先队列",
      "difficulty": "Medium",
      "statement": "请完成题目：Longest Palindromic Substring。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 132,
      "title": "Palindromic Substrings",
      "pattern": "前缀和",
      "difficulty": "Medium",
      "statement": "请完成题目：Palindromic Substrings。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 133,
      "title": "Queue Reconstruction by Height",
      "pattern": "位运算",
      "difficulty": "Medium",
      "statement": "请完成题目：Queue Reconstruction by Height。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 134,
      "title": "Reconstruct Itinerary",
      "pattern": "设计",
      "difficulty": "Medium",
      "statement": "请完成题目：Reconstruct Itinerary。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 135,
      "title": "Hand of Straights",
      "pattern": "双指针",
      "difficulty": "Medium",
      "statement": "请完成题目：Hand of Straights。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 136,
      "title": "Car Fleet",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Car Fleet。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 137,
      "title": "Min Cost to Connect All Points",
      "pattern": "哈希表",
      "difficulty": "Medium",
      "statement": "请完成题目：Min Cost to Connect All Points。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 138,
      "title": "Swim in Rising Water",
      "pattern": "栈",
      "difficulty": "Medium",
      "statement": "请完成题目：Swim in Rising Water。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 139,
      "title": "Min Stack II",
      "pattern": "二分查找",
      "difficulty": "Medium",
      "statement": "请完成题目：Min Stack II。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 140,
      "title": "Design Browser History",
      "pattern": "链表",
      "difficulty": "Medium",
      "statement": "请完成题目：Design Browser History。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 141,
      "title": "LFU Cache",
      "pattern": "树",
      "difficulty": "Hard",
      "statement": "请完成题目：LFU Cache。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 142,
      "title": "Snapshot Array",
      "pattern": "图",
      "difficulty": "Medium",
      "statement": "请完成题目：Snapshot Array。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 143,
      "title": "My Calendar I",
      "pattern": "回溯",
      "difficulty": "Medium",
      "statement": "请完成题目：My Calendar I。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 144,
      "title": "Design Hit Counter",
      "pattern": "动态规划",
      "difficulty": "Medium",
      "statement": "请完成题目：Design Hit Counter。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 145,
      "title": "Data Stream as Disjoint Intervals",
      "pattern": "区间",
      "difficulty": "Medium",
      "statement": "请完成题目：Data Stream as Disjoint Intervals。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 146,
      "title": "Search Suggestions System",
      "pattern": "堆 / 优先队列",
      "difficulty": "Medium",
      "statement": "请完成题目：Search Suggestions System。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 147,
      "title": "Find Peak Element",
      "pattern": "前缀和",
      "difficulty": "Medium",
      "statement": "请完成题目：Find Peak Element。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 148,
      "title": "Search a 2D Matrix",
      "pattern": "位运算",
      "difficulty": "Medium",
      "statement": "请完成题目：Search a 2D Matrix。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 149,
      "title": "Search a 2D Matrix II",
      "pattern": "设计",
      "difficulty": "Medium",
      "statement": "请完成题目：Search a 2D Matrix II。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 150,
      "title": "Sqrt(x)",
      "pattern": "双指针",
      "difficulty": "Easy",
      "statement": "请完成题目：Sqrt(x)。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 151,
      "title": "Pow(x, n)",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Pow(x, n)。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 152,
      "title": "Asteroid Collision",
      "pattern": "哈希表",
      "difficulty": "Medium",
      "statement": "请完成题目：Asteroid Collision。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 153,
      "title": "Simplify Path",
      "pattern": "栈",
      "difficulty": "Medium",
      "statement": "请完成题目：Simplify Path。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 154,
      "title": "Basic Calculator",
      "pattern": "二分查找",
      "difficulty": "Medium",
      "statement": "请完成题目：Basic Calculator。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 155,
      "title": "Generate Parentheses",
      "pattern": "链表",
      "difficulty": "Medium",
      "statement": "请完成题目：Generate Parentheses。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 156,
      "title": "Letter Combinations of a Phone Number",
      "pattern": "树",
      "difficulty": "Medium",
      "statement": "请完成题目：Letter Combinations of a Phone Number。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 157,
      "title": "Sudoku Solver",
      "pattern": "图",
      "difficulty": "Hard",
      "statement": "请完成题目：Sudoku Solver。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 158,
      "title": "Combination Sum II",
      "pattern": "回溯",
      "difficulty": "Medium",
      "statement": "请完成题目：Combination Sum II。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 159,
      "title": "Restore IP Addresses",
      "pattern": "动态规划",
      "difficulty": "Medium",
      "statement": "请完成题目：Restore IP Addresses。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 160,
      "title": "Partition Labels",
      "pattern": "区间",
      "difficulty": "Medium",
      "statement": "请完成题目：Partition Labels。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 161,
      "title": "Validate Stack Sequences",
      "pattern": "堆 / 优先队列",
      "difficulty": "Medium",
      "statement": "请完成题目：Validate Stack Sequences。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 162,
      "title": "Task Scheduler II",
      "pattern": "前缀和",
      "difficulty": "Medium",
      "statement": "请完成题目：Task Scheduler II。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 163,
      "title": "Minimum Remove to Make Valid Parentheses",
      "pattern": "位运算",
      "difficulty": "Medium",
      "statement": "请完成题目：Minimum Remove to Make Valid Parentheses。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 164,
      "title": "RandomizedSet Advanced",
      "pattern": "设计",
      "difficulty": "Medium",
      "statement": "请完成题目：RandomizedSet Advanced。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 165,
      "title": "Design Underground System",
      "pattern": "双指针",
      "difficulty": "Medium",
      "statement": "请完成题目：Design Underground System。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 166,
      "title": "Maximal Rectangle",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Maximal Rectangle。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 167,
      "title": "Longest Valid Parentheses",
      "pattern": "哈希表",
      "difficulty": "Medium",
      "statement": "请完成题目：Longest Valid Parentheses。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 168,
      "title": "Minimum Genetic Mutation",
      "pattern": "栈",
      "difficulty": "Medium",
      "statement": "请完成题目：Minimum Genetic Mutation。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 169,
      "title": "Open the Lock",
      "pattern": "二分查找",
      "difficulty": "Medium",
      "statement": "请完成题目：Open the Lock。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 170,
      "title": "Course Schedule II",
      "pattern": "链表",
      "difficulty": "Medium",
      "statement": "请完成题目：Course Schedule II。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 171,
      "title": "Graph Valid Tree",
      "pattern": "树",
      "difficulty": "Medium",
      "statement": "请完成题目：Graph Valid Tree。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 172,
      "title": "Connected Components in an Undirected Graph",
      "pattern": "图",
      "difficulty": "Medium",
      "statement": "请完成题目：Connected Components in an Undirected Graph。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 173,
      "title": "Find Eventual Safe States",
      "pattern": "回溯",
      "difficulty": "Medium",
      "statement": "请完成题目：Find Eventual Safe States。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 174,
      "title": "Shortest Bridge",
      "pattern": "动态规划",
      "difficulty": "Hard",
      "statement": "请完成题目：Shortest Bridge。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 175,
      "title": "Number of Distinct Islands",
      "pattern": "区间",
      "difficulty": "Medium",
      "statement": "请完成题目：Number of Distinct Islands。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 176,
      "title": "Implement Queue using Stacks",
      "pattern": "堆 / 优先队列",
      "difficulty": "Easy",
      "statement": "请完成题目：Implement Queue using Stacks。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 177,
      "title": "Implement Stack using Queues",
      "pattern": "前缀和",
      "difficulty": "Easy",
      "statement": "请完成题目：Implement Stack using Queues。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 178,
      "title": "Number of Recent Calls",
      "pattern": "位运算",
      "difficulty": "Medium",
      "statement": "请完成题目：Number of Recent Calls。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 179,
      "title": "Maximum Subarray",
      "pattern": "设计",
      "difficulty": "Easy",
      "statement": "请完成题目：Maximum Subarray。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 180,
      "title": "Minimum Size Subarray Sum",
      "pattern": "双指针",
      "difficulty": "Medium",
      "statement": "请完成题目：Minimum Size Subarray Sum。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 181,
      "title": "Find All Numbers Disappeared in an Array",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Find All Numbers Disappeared in an Array。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 182,
      "title": "Sort List",
      "pattern": "哈希表",
      "difficulty": "Medium",
      "statement": "请完成题目：Sort List。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 183,
      "title": "Merge K Sorted Arrays",
      "pattern": "栈",
      "difficulty": "Medium",
      "statement": "请完成题目：Merge K Sorted Arrays。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 184,
      "title": "Top K Frequent Elements II",
      "pattern": "二分查找",
      "difficulty": "Medium",
      "statement": "请完成题目：Top K Frequent Elements II。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 185,
      "title": "Smallest Range Covering Elements from K Lists",
      "pattern": "链表",
      "difficulty": "Medium",
      "statement": "请完成题目：Smallest Range Covering Elements from K Lists。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 186,
      "title": "Range Module",
      "pattern": "树",
      "difficulty": "Hard",
      "statement": "请完成题目：Range Module。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 187,
      "title": "Text Justification",
      "pattern": "图",
      "difficulty": "Hard",
      "statement": "请完成题目：Text Justification。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 188,
      "title": "Merge Sorted Array",
      "pattern": "回溯",
      "difficulty": "Easy",
      "statement": "请完成题目：Merge Sorted Array。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 189,
      "title": "Remove Duplicates from Sorted Array",
      "pattern": "动态规划",
      "difficulty": "Medium",
      "statement": "请完成题目：Remove Duplicates from Sorted Array。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 190,
      "title": "H-Index",
      "pattern": "区间",
      "difficulty": "Medium",
      "statement": "请完成题目：H-Index。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 191,
      "title": "Random Pick Index",
      "pattern": "堆 / 优先队列",
      "difficulty": "Medium",
      "statement": "请完成题目：Random Pick Index。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 192,
      "title": "Meeting Scheduler",
      "pattern": "前缀和",
      "difficulty": "Medium",
      "statement": "请完成题目：Meeting Scheduler。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 193,
      "title": "Employee Free Time",
      "pattern": "位运算",
      "difficulty": "Medium",
      "statement": "请完成题目：Employee Free Time。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 194,
      "title": "Campus Bikes",
      "pattern": "设计",
      "difficulty": "Medium",
      "statement": "请完成题目：Campus Bikes。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 195,
      "title": "Minimum Window Subsequence",
      "pattern": "双指针",
      "difficulty": "Medium",
      "statement": "请完成题目：Minimum Window Subsequence。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 196,
      "title": "Split Array Largest Sum",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Split Array Largest Sum。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 197,
      "title": "Trie Prefix Scores",
      "pattern": "哈希表",
      "difficulty": "Medium",
      "statement": "请完成题目：Trie Prefix Scores。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 198,
      "title": "Substring with Concatenation of All Words",
      "pattern": "栈",
      "difficulty": "Medium",
      "statement": "请完成题目：Substring with Concatenation of All Words。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 199,
      "title": "Maximum Performance of a Team",
      "pattern": "二分查找",
      "difficulty": "Medium",
      "statement": "请完成题目：Maximum Performance of a Team。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 200,
      "title": "Process Tasks Using Servers",
      "pattern": "链表",
      "difficulty": "Medium",
      "statement": "请完成题目：Process Tasks Using Servers。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 201,
      "title": "Design Search Autocomplete System",
      "pattern": "树",
      "difficulty": "Hard",
      "statement": "请完成题目：Design Search Autocomplete System。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 202,
      "title": "Vertical Order Traversal of a Binary Tree",
      "pattern": "图",
      "difficulty": "Medium",
      "statement": "请完成题目：Vertical Order Traversal of a Binary Tree。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 203,
      "title": "Recover Binary Search Tree",
      "pattern": "回溯",
      "difficulty": "Hard",
      "statement": "请完成题目：Recover Binary Search Tree。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 204,
      "title": "Reverse Nodes in k-Group",
      "pattern": "动态规划",
      "difficulty": "Medium",
      "statement": "请完成题目：Reverse Nodes in k-Group。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 205,
      "title": "First Missing Positive",
      "pattern": "区间",
      "difficulty": "Medium",
      "statement": "请完成题目：First Missing Positive。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 206,
      "title": "Find the Celebrity",
      "pattern": "堆 / 优先队列",
      "difficulty": "Hard",
      "statement": "请完成题目：Find the Celebrity。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 207,
      "title": "Robot Room Cleaner",
      "pattern": "前缀和",
      "difficulty": "Medium",
      "statement": "请完成题目：Robot Room Cleaner。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 208,
      "title": "Toeplitz Matrix",
      "pattern": "位运算",
      "difficulty": "Easy",
      "statement": "请完成题目：Toeplitz Matrix。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 209,
      "title": "Missing Ranges",
      "pattern": "设计",
      "difficulty": "Medium",
      "statement": "请完成题目：Missing Ranges。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 210,
      "title": "Find Leaves of Binary Tree",
      "pattern": "双指针",
      "difficulty": "Medium",
      "statement": "请完成题目：Find Leaves of Binary Tree。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 211,
      "title": "Binary Search Tree Iterator",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Binary Search Tree Iterator。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 212,
      "title": "Populating Next Right Pointers in Each Node",
      "pattern": "哈希表",
      "difficulty": "Medium",
      "statement": "请完成题目：Populating Next Right Pointers in Each Node。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 213,
      "title": "Clone N-ary Tree",
      "pattern": "栈",
      "difficulty": "Medium",
      "statement": "请完成题目：Clone N-ary Tree。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 214,
      "title": "Longest Arithmetic Subsequence",
      "pattern": "二分查找",
      "difficulty": "Medium",
      "statement": "请完成题目：Longest Arithmetic Subsequence。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 215,
      "title": "Design File System",
      "pattern": "链表",
      "difficulty": "Medium",
      "statement": "请完成题目：Design File System。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 216,
      "title": "Count Complete Tree Nodes",
      "pattern": "树",
      "difficulty": "Medium",
      "statement": "请完成题目：Count Complete Tree Nodes。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 217,
      "title": "Reverse Polish Evaluation Plus",
      "pattern": "图",
      "difficulty": "Medium",
      "statement": "请完成题目：Reverse Polish Evaluation Plus。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 218,
      "title": "Insert into a Sorted Circular Linked List",
      "pattern": "回溯",
      "difficulty": "Medium",
      "statement": "请完成题目：Insert into a Sorted Circular Linked List。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 219,
      "title": "Meeting Rooms III",
      "pattern": "动态规划",
      "difficulty": "Medium",
      "statement": "请完成题目：Meeting Rooms III。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 220,
      "title": "Number of Wonderful Substrings",
      "pattern": "区间",
      "difficulty": "Medium",
      "statement": "请完成题目：Number of Wonderful Substrings。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 221,
      "title": "Maximum Number of Events That Can Be Attended",
      "pattern": "堆 / 优先队列",
      "difficulty": "Medium",
      "statement": "请完成题目：Maximum Number of Events That Can Be Attended。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 222,
      "title": "Find K Pairs with Smallest Sums",
      "pattern": "前缀和",
      "difficulty": "Medium",
      "statement": "请完成题目：Find K Pairs with Smallest Sums。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 223,
      "title": "Minimum Cost For Tickets",
      "pattern": "位运算",
      "difficulty": "Medium",
      "statement": "请完成题目：Minimum Cost For Tickets。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 224,
      "title": "Paint House",
      "pattern": "设计",
      "difficulty": "Medium",
      "statement": "请完成题目：Paint House。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 225,
      "title": "Paint House II",
      "pattern": "双指针",
      "difficulty": "Medium",
      "statement": "请完成题目：Paint House II。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 226,
      "title": "Partition to K Equal Sum Subsets",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Partition to K Equal Sum Subsets。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 227,
      "title": "Minimum Knight Moves",
      "pattern": "哈希表",
      "difficulty": "Medium",
      "statement": "请完成题目：Minimum Knight Moves。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 228,
      "title": "Robot Bounded In Circle",
      "pattern": "栈",
      "difficulty": "Medium",
      "statement": "请完成题目：Robot Bounded In Circle。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 229,
      "title": "String to Integer atoi",
      "pattern": "二分查找",
      "difficulty": "Medium",
      "statement": "请完成题目：String to Integer atoi。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 230,
      "title": "Roman to Integer",
      "pattern": "链表",
      "difficulty": "Easy",
      "statement": "请完成题目：Roman to Integer。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 231,
      "title": "Integer to Roman",
      "pattern": "树",
      "difficulty": "Medium",
      "statement": "请完成题目：Integer to Roman。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 232,
      "title": "Zigzag Conversion",
      "pattern": "图",
      "difficulty": "Medium",
      "statement": "请完成题目：Zigzag Conversion。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 233,
      "title": "Multiply Strings",
      "pattern": "回溯",
      "difficulty": "Medium",
      "statement": "请完成题目：Multiply Strings。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 234,
      "title": "Next Permutation",
      "pattern": "动态规划",
      "difficulty": "Medium",
      "statement": "请完成题目：Next Permutation。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 235,
      "title": "Find First and Last Position of Element in Sorted Array",
      "pattern": "区间",
      "difficulty": "Medium",
      "statement": "请完成题目：Find First and Last Position of Element in Sorted Array。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 236,
      "title": "Valid Sudoku",
      "pattern": "堆 / 优先队列",
      "difficulty": "Medium",
      "statement": "请完成题目：Valid Sudoku。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 237,
      "title": "Sudoku Validator Advanced",
      "pattern": "前缀和",
      "difficulty": "Medium",
      "statement": "请完成题目：Sudoku Validator Advanced。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 238,
      "title": "Count and Say",
      "pattern": "位运算",
      "difficulty": "Easy",
      "statement": "请完成题目：Count and Say。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 239,
      "title": "Permutations II",
      "pattern": "设计",
      "difficulty": "Medium",
      "statement": "请完成题目：Permutations II。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 240,
      "title": "Jump Game VI",
      "pattern": "双指针",
      "difficulty": "Medium",
      "statement": "请完成题目：Jump Game VI。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 241,
      "title": "Binary Tree Zigzag Level Order Traversal",
      "pattern": "滑动窗口",
      "difficulty": "Medium",
      "statement": "请完成题目：Binary Tree Zigzag Level Order Traversal。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 242,
      "title": "Build an Array With Stack Operations",
      "pattern": "哈希表",
      "difficulty": "Medium",
      "statement": "请完成题目：Build an Array With Stack Operations。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    },
    {
      "id": 243,
      "title": "Flatten Binary Tree to Linked List",
      "pattern": "栈",
      "difficulty": "Medium",
      "statement": "请完成题目：Flatten Binary Tree to Linked List。建议先写思路，再落代码。",
      "input": "sample input",
      "output": "sample output"
    }
  ],
  "quickActions": [
    {
      "label": "打开知识库",
      "panel": "knowledge"
    },
    {
      "label": "进入算法区",
      "panel": "coding"
    },
    {
      "label": "开始随机抽题",
      "panel": "interview"
    },
    {
      "label": "回到总览",
      "panel": "dashboard"
    },
    {
      "label": "编辑思维导图",
      "panel": "mindmap"
    }
  ],
  "nav": [
    {
      "id": "dashboard",
      "label": "总览",
      "icon": "⌘"
    },
    {
      "id": "resume-lab",
      "label": "简历诊断",
      "icon": "CV"
    },
    {
      "id": "knowledge",
      "label": "知识库 + 备忘",
      "icon": "KB"
    },
    {
      "id": "interview",
      "label": "模拟面试",
      "icon": "AI"
    },
    {
      "id": "coding",
      "label": "算法练习",
      "icon": "{}"
    },
    {
      "id": "mindmap",
      "label": "思维导图",
      "icon": "MM"
    }
  ]
};
