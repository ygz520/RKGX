class SoftExamQuiz {
    constructor() {
        // 题目数据
        this.questions = [];
        
        // 生成多样化的题目，每个管理领域10道高频考点题
        const questionTemplates = [
            // 项目整合管理
            {
                content: "2026年软考高项考试中，项目整合管理的首要过程是？",
                options: ["A. 制定项目章程", "B. 制定项目管理计划", "C. 指导与管理项目工作", "D. 监控项目工作"],
                answer: "A",
                explanation: "制定项目章程是项目整合管理的首要过程，它正式授权项目的开始。",
                category: "integration",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，项目管理计划的作用不包括？",
                options: ["A. 指导项目执行", "B. 监控项目进展", "C. 作为项目收尾的依据", "D. 替代项目章程"],
                answer: "D",
                explanation: "项目管理计划不能替代项目章程，项目章程是正式授权项目的文件。",
                category: "integration",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，指导与管理项目工作的输出不包括？",
                options: ["A. 可交付成果", "B. 工作绩效数据", "C. 变更请求", "D. 项目管理计划更新"],
                answer: "D",
                explanation: "项目管理计划更新是监控项目工作的输出，不是指导与管理项目工作的输出。",
                category: "integration",
                frequency: "high",
                difficulty: "hard"
            },
            {
                content: "2026年软考高项考试中，监控项目工作的主要作用是？",
                options: ["A. 执行项目计划", "B. 收集项目绩效数据", "C. 确保项目目标的实现", "D. 管理项目变更"],
                answer: "C",
                explanation: "监控项目工作的主要作用是确保项目目标的实现，通过跟踪、审查和报告项目进展。",
                category: "integration",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，实施整体变更控制的工具不包括？",
                options: ["A. 专家判断", "B. 变更控制工具", "C. 会议", "D. 偏差分析"],
                answer: "D",
                explanation: "偏差分析是监控项目工作的工具，不是实施整体变更控制的工具。",
                category: "integration",
                frequency: "high",
                difficulty: "hard"
            },
            {
                content: "2026年软考高项考试中，结束项目或阶段的输出不包括？",
                options: ["A. 最终产品", "B. 组织过程资产更新", "C. 项目文件更新", "D. 变更请求"],
                answer: "D",
                explanation: "变更请求是指导与管理项目工作的输出，不是结束项目或阶段的输出。",
                category: "integration",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，项目章程的内容不包括？",
                options: ["A. 项目目的", "B. 项目范围描述", "C. 详细的项目进度计划", "D. 项目经理的授权"],
                answer: "C",
                explanation: "详细的项目进度计划是项目管理计划的内容，不是项目章程的内容。",
                category: "integration",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，项目管理计划的组成部分不包括？",
                options: ["A. 范围基准", "B. 进度基准", "C. 成本基准", "D. 项目章程"],
                answer: "D",
                explanation: "项目章程是独立于项目管理计划的文件，不是项目管理计划的组成部分。",
                category: "integration",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，工作绩效报告的主要作用是？",
                options: ["A. 记录项目执行情况", "B. 为决策提供依据", "C. 监控项目风险", "D. 管理项目变更"],
                answer: "B",
                explanation: "工作绩效报告的主要作用是为决策提供依据，它汇总了项目的绩效信息。",
                category: "integration",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，变更请求的类型不包括？",
                options: ["A. 纠正措施", "B. 预防措施", "C. 缺陷补救", "D. 项目终止"],
                answer: "D",
                explanation: "项目终止不是变更请求的类型，变更请求包括纠正措施、预防措施和缺陷补救。",
                category: "integration",
                frequency: "high",
                difficulty: "medium"
            },
            
            // 项目范围管理
            {
                content: "2026年软考高项考试中，以下哪个不是项目范围管理的过程？",
                options: ["A. 规划范围管理", "B. 收集需求", "C. 定义范围", "D. 控制进度"],
                answer: "D",
                explanation: "控制进度是项目时间管理的过程，不是范围管理的过程。",
                category: "scope",
                frequency: "high",
                difficulty: "easy"
            },
            {
                content: "2026年软考高项考试中，收集需求的工具不包括？",
                options: ["A. 访谈", "B. 问卷调查", "C. 头脑风暴", "D. 关键路径法"],
                answer: "D",
                explanation: "关键路径法是项目时间管理的工具，不是收集需求的工具。",
                category: "scope",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，范围说明书的内容不包括？",
                options: ["A. 项目范围描述", "B. 验收标准", "C. 详细的WBS", "D. 项目边界"],
                answer: "C",
                explanation: "详细的WBS是创建WBS过程的输出，不是范围说明书的内容。",
                category: "scope",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，WBS的作用不包括？",
                options: ["A. 明确项目范围", "B. 便于资源分配", "C. 作为进度计划的基础", "D. 替代项目章程"],
                answer: "D",
                explanation: "WBS不能替代项目章程，项目章程是正式授权项目的文件。",
                category: "scope",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，控制范围的主要作用是？",
                options: ["A. 确保项目范围的完整和正确", "B. 管理范围变更", "C. 制定项目范围计划", "D. 收集项目需求"],
                answer: "B",
                explanation: "控制范围的主要作用是管理范围变更，确保项目范围在批准的范围内。",
                category: "scope",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，范围基准的组成部分不包括？",
                options: ["A. 范围说明书", "B. WBS", "C. WBS词典", "D. 项目章程"],
                answer: "D",
                explanation: "项目章程是独立于范围基准的文件，不是范围基准的组成部分。",
                category: "scope",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，需求跟踪矩阵的作用是？",
                options: ["A. 跟踪需求的实现情况", "B. 管理项目风险", "C. 控制项目成本", "D. 制定项目进度计划"],
                answer: "A",
                explanation: "需求跟踪矩阵的作用是跟踪需求的实现情况，确保所有需求都被满足。",
                category: "scope",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，范围蔓延是指？",
                options: ["A. 项目范围的合理变更", "B. 项目范围的意外扩大", "C. 项目范围的缩小", "D. 项目范围的明确化"],
                answer: "B",
                explanation: "范围蔓延是指项目范围的意外扩大，通常是由于未经批准的变更导致的。",
                category: "scope",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，创建WBS的工具不包括？",
                options: ["A. 分解", "B. 专家判断", "C. 滚动式规划", "D. 关键路径法"],
                answer: "D",
                explanation: "关键路径法是项目时间管理的工具，不是创建WBS的工具。",
                category: "scope",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，验证范围的主要作用是？",
                options: ["A. 确保项目范围的完整和正确", "B. 获得干系人对可交付成果的验收", "C. 管理范围变更", "D. 制定项目范围计划"],
                answer: "B",
                explanation: "验证范围的主要作用是获得干系人对可交付成果的验收，确保可交付成果符合验收标准。",
                category: "scope",
                frequency: "high",
                difficulty: "medium"
            },
            
            // 项目时间管理
            {
                content: "2026年软考高项考试中，关键路径法的主要作用是？",
                options: ["A. 确定项目的最短完成时间", "B. 确定项目的最长完成时间", "C. 确定项目的最优资源分配", "D. 确定项目的风险等级"],
                answer: "A",
                explanation: "关键路径法通过分析项目网络图中的最长路径，确定项目的最短完成时间。",
                category: "time",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，规划进度管理的输出不包括？",
                options: ["A. 进度管理计划", "B. 项目进度计划", "C. 进度基准", "D. 资源日历"],
                answer: "B",
                explanation: "项目进度计划是制定进度计划过程的输出，不是规划进度管理的输出。",
                category: "time",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，定义活动的工具不包括？",
                options: ["A. 分解", "B. 滚动式规划", "C. 专家判断", "D. 关键路径法"],
                answer: "D",
                explanation: "关键路径法是制定进度计划的工具，不是定义活动的工具。",
                category: "time",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，排列活动顺序的工具不包括？",
                options: ["A. 紧前关系绘图法", "B. 确定依赖关系", "C. 提前量和滞后量", "D. 资源平衡"],
                answer: "D",
                explanation: "资源平衡是制定进度计划的工具，不是排列活动顺序的工具。",
                category: "time",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，估算活动持续时间的工具不包括？",
                options: ["A. 类比估算", "B. 参数估算", "C. 三点估算", "D. 资源平衡"],
                answer: "D",
                explanation: "资源平衡是制定进度计划的工具，不是估算活动持续时间的工具。",
                category: "time",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，制定进度计划的工具不包括？",
                options: ["A. 关键路径法", "B. 资源优化技术", "C. 进度压缩", "D. 分解"],
                answer: "D",
                explanation: "分解是定义活动的工具，不是制定进度计划的工具。",
                category: "time",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，控制进度的工具不包括？",
                options: ["A. 绩效审查", "B. 趋势分析", "C. 关键路径法", "D. 分解"],
                answer: "D",
                explanation: "分解是定义活动的工具，不是控制进度的工具。",
                category: "time",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，资源优化技术不包括？",
                options: ["A. 资源平衡", "B. 资源平滑", "C. 关键链法", "D. 分解"],
                answer: "D",
                explanation: "分解是定义活动的工具，不是资源优化技术。",
                category: "time",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，进度压缩技术不包括？",
                options: ["A. 快速跟进", "B. 赶工", "C. 资源平衡", "D. 并行工作"],
                answer: "C",
                explanation: "资源平衡是资源优化技术，不是进度压缩技术。",
                category: "time",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，关键链法的主要作用是？",
                options: ["A. 考虑资源约束", "B. 确定关键路径", "C. 压缩项目进度", "D. 管理项目风险"],
                answer: "A",
                explanation: "关键链法的主要作用是考虑资源约束，通过添加缓冲来管理项目进度。",
                category: "time",
                frequency: "high",
                difficulty: "medium"
            },
            
            // 项目成本管理
            {
                content: "2026年软考高项考试中，以下哪个成本估算方法适用于项目早期阶段？",
                options: ["A. 自下而上估算", "B. 类比估算", "C. 参数估算", "D. 三点估算"],
                answer: "B",
                explanation: "类比估算适用于项目早期阶段，因为它基于类似项目的历史数据，所需信息较少。",
                category: "cost",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，规划成本管理的输出不包括？",
                options: ["A. 成本管理计划", "B. 成本基准", "C. 项目预算", "D. 资源日历"],
                answer: "B",
                explanation: "成本基准是制定预算过程的输出，不是规划成本管理的输出。",
                category: "cost",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，估算成本的工具不包括？",
                options: ["A. 类比估算", "B. 参数估算", "C. 三点估算", "D. 挣值分析"],
                answer: "D",
                explanation: "挣值分析是控制成本的工具，不是估算成本的工具。",
                category: "cost",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，制定预算的输出不包括？",
                options: ["A. 成本基准", "B. 项目预算", "C. 成本管理计划", "D. 项目资金需求"],
                answer: "C",
                explanation: "成本管理计划是规划成本管理的输出，不是制定预算的输出。",
                category: "cost",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，控制成本的工具不包括？",
                options: ["A. 挣值分析", "B. 趋势分析", "C. 偏差分析", "D. 类比估算"],
                answer: "D",
                explanation: "类比估算是估算成本的工具，不是控制成本的工具。",
                category: "cost",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，挣值分析的指标不包括？",
                options: ["A. 计划值(PV)", "B. 实际成本(AC)", "C. 挣值(EV)", "D. 资源平衡"],
                answer: "D",
                explanation: "资源平衡是制定进度计划的工具，不是挣值分析的指标。",
                category: "cost",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，成本偏差(CV)的计算公式是？",
                options: ["A. EV-AC", "B. EV-PV", "C. AC-EV", "D. PV-EV"],
                answer: "A",
                explanation: "成本偏差(CV)的计算公式是挣值(EV)减去实际成本(AC)，即CV=EV-AC。",
                category: "cost",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，进度偏差(SV)的计算公式是？",
                options: ["A. EV-AC", "B. EV-PV", "C. AC-EV", "D. PV-EV"],
                answer: "B",
                explanation: "进度偏差(SV)的计算公式是挣值(EV)减去计划值(PV)，即SV=EV-PV。",
                category: "cost",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，成本绩效指数(CPI)的计算公式是？",
                options: ["A. EV/AC", "B. EV/PV", "C. AC/EV", "D. PV/EV"],
                answer: "A",
                explanation: "成本绩效指数(CPI)的计算公式是挣值(EV)除以实际成本(AC)，即CPI=EV/AC。",
                category: "cost",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，进度绩效指数(SPI)的计算公式是？",
                options: ["A. EV/AC", "B. EV/PV", "C. AC/EV", "D. PV/EV"],
                answer: "B",
                explanation: "进度绩效指数(SPI)的计算公式是挣值(EV)除以计划值(PV)，即SPI=EV/PV。",
                category: "cost",
                frequency: "high",
                difficulty: "medium"
            },
            
            // 项目质量管理
            {
                content: "2026年软考高项考试中，质量控制的主要目的是？",
                options: ["A. 确保项目符合质量标准", "B. 规划质量管理活动", "C. 提高项目团队的质量意识", "D. 减少项目的质量成本"],
                answer: "A",
                explanation: "质量控制的主要目的是监控项目结果，确保它们符合质量标准。",
                category: "quality",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，规划质量管理的输出不包括？",
                options: ["A. 质量管理计划", "B. 质量测量指标", "C. 质量核对单", "D. 质量控制测量结果"],
                answer: "D",
                explanation: "质量控制测量结果是控制质量的输出，不是规划质量管理的输出。",
                category: "quality",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，实施质量保证的工具不包括？",
                options: ["A. 质量审计", "B. 过程分析", "C. 控制图", "D. 质量改进方法"],
                answer: "C",
                explanation: "控制图是控制质量的工具，不是实施质量保证的工具。",
                category: "quality",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，控制质量的工具不包括？",
                options: ["A. 控制图", "B. 直方图", "C. 帕累托图", "D. 质量审计"],
                answer: "D",
                explanation: "质量审计是实施质量保证的工具，不是控制质量的工具。",
                category: "quality",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，质量成本不包括？",
                options: ["A. 预防成本", "B. 评估成本", "C. 失败成本", "D. 直接成本"],
                answer: "D",
                explanation: "直接成本是项目成本的组成部分，不是质量成本的分类。",
                category: "quality",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，六西格玛的目标是？",
                options: ["A. 3.4缺陷/百万机会", "B. 6.8缺陷/百万机会", "C. 13.6缺陷/百万机会", "D. 27缺陷/百万机会"],
                answer: "A",
                explanation: "六西格玛的目标是3.4缺陷/百万机会，代表了极高的质量水平。",
                category: "quality",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，全面质量管理(TQM)的核心理念是？",
                options: ["A. 持续改进", "B. 客户满意", "C. 全员参与", "D. 以上都是"],
                answer: "D",
                explanation: "全面质量管理(TQM)的核心理念包括持续改进、客户满意和全员参与。",
                category: "quality",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，质量核对单的作用是？",
                options: ["A. 确保质量标准的执行", "B. 记录质量问题", "C. 分析质量数据", "D. 制定质量计划"],
                answer: "A",
                explanation: "质量核对单的作用是确保质量标准的执行，它列出了需要检查的项目。",
                category: "quality",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，控制图的作用是？",
                options: ["A. 识别质量问题的根本原因", "B. 监控过程是否稳定", "C. 分析质量数据的分布", "D. 确定质量改进的优先级"],
                answer: "B",
                explanation: "控制图的作用是监控过程是否稳定，识别过程中的异常波动。",
                category: "quality",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，帕累托图的作用是？",
                options: ["A. 识别质量问题的根本原因", "B. 监控过程是否稳定", "C. 确定质量改进的优先级", "D. 分析质量数据的分布"],
                answer: "C",
                explanation: "帕累托图的作用是确定质量改进的优先级，它按照影响程度排列质量问题。",
                category: "quality",
                frequency: "high",
                difficulty: "medium"
            },
            
            // 项目人力资源管理
            {
                content: "2026年软考高项考试中，团队建设的主要目标是？",
                options: ["A. 提高团队绩效", "B. 减少团队冲突", "C. 增强团队凝聚力", "D. 以上都是"],
                answer: "D",
                explanation: "团队建设的主要目标包括提高团队绩效、减少团队冲突和增强团队凝聚力。",
                category: "hr",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，规划资源管理的输出不包括？",
                options: ["A. 资源管理计划", "B. 团队章程", "C. 资源日历", "D. 项目团队分配"],
                answer: "D",
                explanation: "项目团队分配是获取资源过程的输出，不是规划资源管理的输出。",
                category: "hr",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，获取资源的工具不包括？",
                options: ["A. 预分派", "B. 谈判", "C. 招募", "D. 团队建设活动"],
                answer: "D",
                explanation: "团队建设活动是建设团队的工具，不是获取资源的工具。",
                category: "hr",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，建设团队的工具不包括？",
                options: ["A. 团队建设活动", "B. 培训", "C. 认可与奖励", "D. 谈判"],
                answer: "D",
                explanation: "谈判是获取资源的工具，不是建设团队的工具。",
                category: "hr",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，管理团队的工具不包括？",
                options: ["A. 观察与交谈", "B. 项目绩效评估", "C. 冲突管理", "D. 团队建设活动"],
                answer: "D",
                explanation: "团队建设活动是建设团队的工具，不是管理团队的工具。",
                category: "hr",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，冲突管理的策略不包括？",
                options: ["A. 合作", "B. 竞争", "C. 回避", "D. 妥协"],
                answer: "B",
                explanation: "竞争不是冲突管理的策略，冲突管理的策略包括合作、回避、妥协、迁就和强制。",
                category: "hr",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，项目经理的权力不包括？",
                options: ["A. 正式权力", "B. 奖励权力", "C. 惩罚权力", "D. 专家权力"],
                answer: "C",
                explanation: "惩罚权力不是项目经理的主要权力，项目经理的权力包括正式权力、奖励权力、专家权力和参照权力。",
                category: "hr",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，团队发展的阶段不包括？",
                options: ["A. 形成阶段", "B. 震荡阶段", "C. 规范阶段", "D. 解散阶段"],
                answer: "D",
                explanation: "团队发展的阶段包括形成阶段、震荡阶段、规范阶段和执行阶段，解散阶段不是团队发展的阶段。",
                category: "hr",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，虚拟团队的特点不包括？",
                options: ["A. 地理位置分散", "B. 沟通依赖技术", "C. 团队成员面对面交流", "D. 灵活性高"],
                answer: "C",
                explanation: "虚拟团队的特点是地理位置分散，沟通依赖技术，灵活性高，团队成员通常不面对面交流。",
                category: "hr",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，资源日历的作用是？",
                options: ["A. 记录资源的可用性", "B. 规划资源的使用", "C. 监控资源的使用情况", "D. 以上都是"],
                answer: "D",
                explanation: "资源日历的作用包括记录资源的可用性、规划资源的使用和监控资源的使用情况。",
                category: "hr",
                frequency: "high",
                difficulty: "medium"
            },
            
            // 项目沟通管理
            {
                content: "2026年软考高项考试中，沟通管理计划不包括以下哪项内容？",
                options: ["A. 沟通渠道", "B. 沟通频率", "C. 沟通责任人", "D. 沟通技术"],
                answer: "C",
                explanation: "沟通管理计划包括沟通渠道、沟通频率和沟通技术等内容，但通常不包括具体的沟通责任人。",
                category: "communication",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，规划沟通管理的输出不包括？",
                options: ["A. 沟通管理计划", "B. 项目沟通计划", "C. 沟通需求分析", "D. 相关方沟通需求"],
                answer: "B",
                explanation: "项目沟通计划不是规划沟通管理的输出，沟通管理计划是规划沟通管理的主要输出。",
                category: "communication",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，管理沟通的工具不包括？",
                options: ["A. 沟通技术", "B. 沟通方法", "C. 项目管理信息系统", "D. 沟通需求分析"],
                answer: "D",
                explanation: "沟通需求分析是规划沟通管理的工具，不是管理沟通的工具。",
                category: "communication",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，控制沟通的工具不包括？",
                options: ["A. 信息管理系统", "B. 专家判断", "C. 会议", "D. 沟通技术"],
                answer: "D",
                explanation: "沟通技术是管理沟通的工具，不是控制沟通的工具。",
                category: "communication",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，沟通渠道的计算公式是？",
                options: ["A. n(n-1)/2", "B. n(n+1)/2", "C. n^2/2", "D. n^2-n"],
                answer: "A",
                explanation: "沟通渠道的计算公式是n(n-1)/2，其中n是团队成员的数量。",
                category: "communication",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，沟通方法不包括？",
                options: ["A. 推式沟通", "B. 拉式沟通", "C. 交互式沟通", "D. 被动式沟通"],
                answer: "D",
                explanation: "被动式沟通不是沟通方法，沟通方法包括推式沟通、拉式沟通和交互式沟通。",
                category: "communication",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，推式沟通适用于？",
                options: ["A. 信息量大的情况", "B. 需要立即反馈的情况", "C. 向特定接收方发送信息", "D. 向广泛受众发送信息"],
                answer: "C",
                explanation: "推式沟通适用于向特定接收方发送信息，如电子邮件、备忘录等。",
                category: "communication",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，拉式沟通适用于？",
                options: ["A. 信息量大的情况", "B. 需要立即反馈的情况", "C. 向特定接收方发送信息", "D. 向少数受众发送信息"],
                answer: "A",
                explanation: "拉式沟通适用于信息量大的情况，如知识库、项目管理信息系统等。",
                category: "communication",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，交互式沟通适用于？",
                options: ["A. 信息量大的情况", "B. 需要立即反馈的情况", "C. 向特定接收方发送信息", "D. 向广泛受众发送信息"],
                answer: "B",
                explanation: "交互式沟通适用于需要立即反馈的情况，如会议、电话等。",
                category: "communication",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，有效沟通的障碍不包括？",
                options: ["A. 文化差异", "B. 语言障碍", "C. 技术问题", "D. 明确的沟通目标"],
                answer: "D",
                explanation: "明确的沟通目标是有效沟通的要素，不是沟通障碍。",
                category: "communication",
                frequency: "high",
                difficulty: "medium"
            },
            
            // 项目风险管理
            {
                content: "2026年软考高项考试中，风险应对策略不包括以下哪项？",
                options: ["A. 规避", "B. 转移", "C. 接受", "D. 忽略"],
                answer: "D",
                explanation: "风险应对策略包括规避、转移、减轻和接受，不包括忽略。",
                category: "risk",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，规划风险管理的输出不包括？",
                options: ["A. 风险管理计划", "B. 风险登记册", "C. 风险分解结构", "D. 风险阈值"],
                answer: "B",
                explanation: "风险登记册是识别风险过程的输出，不是规划风险管理的输出。",
                category: "risk",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，识别风险的工具不包括？",
                options: ["A. 头脑风暴", "B. 德尔菲技术", "C. 风险概率和影响评估", "D. 核对单分析"],
                answer: "C",
                explanation: "风险概率和影响评估是实施定性风险分析的工具，不是识别风险的工具。",
                category: "risk",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，实施定性风险分析的工具不包括？",
                options: ["A. 风险概率和影响评估", "B. 风险数据质量评估", "C. 风险分类", "D. 蒙特卡洛分析"],
                answer: "D",
                explanation: "蒙特卡洛分析是实施定量风险分析的工具，不是实施定性风险分析的工具。",
                category: "risk",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，实施定量风险分析的工具不包括？",
                options: ["A. 蒙特卡洛分析", "B. 敏感性分析", "C. 决策树分析", "D. 风险概率和影响评估"],
                answer: "D",
                explanation: "风险概率和影响评估是实施定性风险分析的工具，不是实施定量风险分析的工具。",
                category: "risk",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，规划风险应对的工具不包括？",
                options: ["A. 策略分析", "B. 专家判断", "C. 风险登记册", "D. 会议"],
                answer: "C",
                explanation: "风险登记册是规划风险应对的输入，不是工具。",
                category: "risk",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，监控风险的工具不包括？",
                options: ["A. 风险审计", "B. 偏差和趋势分析", "C. 技术绩效测量", "D. 蒙特卡洛分析"],
                answer: "D",
                explanation: "蒙特卡洛分析是实施定量风险分析的工具，不是监控风险的工具。",
                category: "risk",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，风险的特征不包括？",
                options: ["A. 不确定性", "B. 影响", "C. 可管理性", "D. 确定性"],
                answer: "D",
                explanation: "风险的特征包括不确定性、影响和可管理性，不包括确定性。",
                category: "risk",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，风险概率是指？",
                options: ["A. 风险发生的可能性", "B. 风险的影响程度", "C. 风险的优先级", "D. 风险的应对成本"],
                answer: "A",
                explanation: "风险概率是指风险发生的可能性，通常用百分比表示。",
                category: "risk",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，风险影响是指？",
                options: ["A. 风险发生的可能性", "B. 风险对项目目标的影响程度", "C. 风险的优先级", "D. 风险的应对成本"],
                answer: "B",
                explanation: "风险影响是指风险对项目目标的影响程度，通常用严重程度表示。",
                category: "risk",
                frequency: "high",
                difficulty: "medium"
            },
            
            // 项目采购管理
            {
                content: "2026年软考高项考试中，采购管理的首要过程是？",
                options: ["A. 规划采购管理", "B. 实施采购", "C. 控制采购", "D. 结束采购"],
                answer: "A",
                explanation: "规划采购管理是采购管理的首要过程，它确定采购的方法和策略。",
                category: "procurement",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，规划采购管理的输出不包括？",
                options: ["A. 采购管理计划", "B. 采购工作说明书", "C. 采购文档", "D. 合同"],
                answer: "D",
                explanation: "合同是实施采购过程的输出，不是规划采购管理的输出。",
                category: "procurement",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，实施采购的工具不包括？",
                options: ["A. 投标人会议", "B. 建议书评价技术", "C. 独立估算", "D. 合同变更控制系统"],
                answer: "D",
                explanation: "合同变更控制系统是控制采购的工具，不是实施采购的工具。",
                category: "procurement",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，控制采购的工具不包括？",
                options: ["A. 合同变更控制系统", "B. 绩效审查", "C. 检查与审计", "D. 投标人会议"],
                answer: "D",
                explanation: "投标人会议是实施采购的工具，不是控制采购的工具。",
                category: "procurement",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，结束采购的输出不包括？",
                options: ["A. 最终产品", "B. 组织过程资产更新", "C. 采购关闭", "D. 合同"],
                answer: "D",
                explanation: "合同是实施采购过程的输出，不是结束采购的输出。",
                category: "procurement",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，采购工作说明书的内容不包括？",
                options: ["A. 采购项目的详细描述", "B. 验收标准", "C. 合同条款", "D. 交付时间"],
                answer: "C",
                explanation: "合同条款是合同的内容，不是采购工作说明书的内容。",
                category: "procurement",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，合同类型不包括？",
                options: ["A. 固定总价合同", "B. 成本补偿合同", "C. 工料合同", "D. 口头合同"],
                answer: "D",
                explanation: "口头合同不是正式的合同类型，正式的合同类型包括固定总价合同、成本补偿合同和工料合同。",
                category: "procurement",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，固定总价合同适用于？",
                options: ["A. 范围明确的项目", "B. 范围不明确的项目", "C. 风险较高的项目", "D. 成本难以估算的项目"],
                answer: "A",
                explanation: "固定总价合同适用于范围明确的项目，因为卖方承担了大部分风险。",
                category: "procurement",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，成本补偿合同适用于？",
                options: ["A. 范围明确的项目", "B. 范围不明确的项目", "C. 风险较低的项目", "D. 成本易于估算的项目"],
                answer: "B",
                explanation: "成本补偿合同适用于范围不明确的项目，因为买方承担了大部分风险。",
                category: "procurement",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，工料合同适用于？",
                options: ["A. 范围明确的项目", "B. 短期项目", "C. 风险较高的项目", "D. 成本难以估算的项目"],
                answer: "B",
                explanation: "工料合同适用于短期项目或范围不确定的项目，它结合了固定总价合同和成本补偿合同的特点。",
                category: "procurement",
                frequency: "high",
                difficulty: "medium"
            },
            
            // 项目干系人管理
            {
                content: "2026年软考高项考试中，干系人分析的主要目的是？",
                options: ["A. 识别干系人", "B. 分析干系人的影响和利益", "C. 制定干系人管理策略", "D. 监控干系人参与"],
                answer: "B",
                explanation: "干系人分析的主要目的是分析干系人的影响、利益和期望，以便制定有效的干系人管理策略。",
                category: "stakeholder",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，识别干系人的工具不包括？",
                options: ["A. 干系人分析", "B. 专家判断", "C. 会议", "D. 头脑风暴"],
                answer: "D",
                explanation: "头脑风暴是识别风险的工具，不是识别干系人的工具。",
                category: "stakeholder",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，规划干系人参与的输出不包括？",
                options: ["A. 干系人参与计划", "B. 干系人登记册", "C. 沟通管理计划", "D. 项目管理计划更新"],
                answer: "B",
                explanation: "干系人登记册是识别干系人过程的输出，不是规划干系人参与的输出。",
                category: "stakeholder",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，管理干系人参与的工具不包括？",
                options: ["A. 沟通技能", "B. 人际关系技能", "C. 管理技能", "D. 干系人分析"],
                answer: "D",
                explanation: "干系人分析是识别干系人的工具，不是管理干系人参与的工具。",
                category: "stakeholder",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，监督干系人参与的工具不包括？",
                options: ["A. 干系人分析", "B. 沟通技能", "C. 人际关系技能", "D. 专家判断"],
                answer: "A",
                explanation: "干系人分析是识别干系人的工具，不是监督干系人参与的工具。",
                category: "stakeholder",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，干系人登记册的内容不包括？",
                options: ["A. 干系人姓名", "B. 干系人角色", "C. 干系人影响力", "D. 干系人管理策略"],
                answer: "D",
                explanation: "干系人管理策略是干系人参与计划的内容，不是干系人登记册的内容。",
                category: "stakeholder",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，干系人参与计划的内容不包括？",
                options: ["A. 干系人沟通需求", "B. 干系人管理策略", "C. 干系人参与程度", "D. 干系人姓名"],
                answer: "D",
                explanation: "干系人姓名是干系人登记册的内容，不是干系人参与计划的内容。",
                category: "stakeholder",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，干系人的参与程度不包括？",
                options: ["A. 不知晓", "B. 抵制", "C. 支持", "D. 中立"],
                answer: "D",
                explanation: "干系人的参与程度包括不知晓、抵制、中立、支持和领导，中立是其中之一。",
                category: "stakeholder",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，管理干系人参与的主要作用是？",
                options: ["A. 识别干系人", "B. 规划干系人参与", "C. 与干系人沟通和协作", "D. 监控干系人参与"],
                answer: "C",
                explanation: "管理干系人参与的主要作用是与干系人沟通和协作，以满足其需求和期望。",
                category: "stakeholder",
                frequency: "high",
                difficulty: "medium"
            },
            {
                content: "2026年软考高项考试中，监督干系人参与的主要作用是？",
                options: ["A. 识别干系人", "B. 规划干系人参与", "C. 与干系人沟通和协作", "D. 调整干系人参与策略"],
                answer: "D",
                explanation: "监督干系人参与的主要作用是调整干系人参与策略，以确保干系人参与的有效性。",
                category: "stakeholder",
                frequency: "high",
                difficulty: "medium"
            }
        ];
        
        // 为每个题目添加唯一ID
        questionTemplates.forEach((template, index) => {
            this.questions.push({
                id: index + 1,
                ...template
            });
        });
        
        // 状态变量
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.answeredCount = 0;
        this.correctCount = 0;
        this.wrongQuestions = [];
        this.selectedAnswers = [];
        this.totalQuestions = 15;
        this.totalScore = 100;
        
        // DOM元素
        this.scoreElement = document.getElementById('score');
        this.answeredElement = document.getElementById('answered');
        this.accuracyElement = document.getElementById('accuracy');
        this.questionNumberElement = document.getElementById('question-number');
        this.questionTypeElement = document.getElementById('question-type');
        this.questionContentElement = document.getElementById('question-content');
        this.optionsContainer = document.getElementById('options-container');
        this.explanationElement = document.getElementById('explanation');
        this.wrongListElement = document.getElementById('wrong-list');
        
        // 按钮元素
        this.prevButton = document.getElementById('prev-btn');
        this.submitButton = document.getElementById('submit-btn');
        this.nextButton = document.getElementById('next-btn');
        this.resetButton = document.getElementById('reset-btn');
        
        // 分类按钮
        this.categoryButtons = document.querySelectorAll('.category-btn');
        
        // 初始化
        this.init();
        this.setupEventListeners();
    }
    
    init() {
        // 随机生成15道题
        this.generateRandomQuestions();
        this.renderCurrentQuestion();
        this.updateStats();
        this.renderWrongQuestions();
        
        // 隐藏分类选择
        document.querySelector('.category-selector').style.display = 'none';
    }
    
    generateRandomQuestions() {
        // 优先选择高频考点题
        const highFrequencyQuestions = this.questions.filter(q => q.frequency === 'high');
        
        // 打乱高频考点题顺序
        const shuffledHighFrequency = [...highFrequencyQuestions].sort(() => 0.5 - Math.random());
        
        // 确保至少有15道高频考点题
        if (shuffledHighFrequency.length >= this.totalQuestions) {
            this.filteredQuestions = shuffledHighFrequency.slice(0, this.totalQuestions);
        } else {
            // 如果高频考点题不足，从所有题目中补充
            const remainingQuestions = this.questions.filter(q => !shuffledHighFrequency.includes(q));
            const shuffledRemaining = [...remainingQuestions].sort(() => 0.5 - Math.random());
            this.filteredQuestions = [...shuffledHighFrequency, ...shuffledRemaining].slice(0, this.totalQuestions);
        }
        
        this.selectedAnswers = new Array(this.totalQuestions).fill(null);
        this.currentQuestionIndex = 0;
    }
    
    setupEventListeners() {
        // 按钮事件监听
        this.prevButton.addEventListener('click', () => this.prevQuestion());
        this.submitButton.addEventListener('click', () => this.submitAnswer());
        this.nextButton.addEventListener('click', () => this.nextQuestion());
        this.resetButton.addEventListener('click', () => this.resetQuiz());
    }
    
    renderCurrentQuestion() {
        if (this.filteredQuestions.length === 0) {
            this.questionContentElement.textContent = '没有题目';
            this.optionsContainer.innerHTML = '';
            this.explanationElement.innerHTML = '';
            return;
        }
        
        const question = this.filteredQuestions[this.currentQuestionIndex];
        this.questionNumberElement.textContent = `第${this.currentQuestionIndex + 1}题`;
        this.questionTypeElement.textContent = question.type;
        this.questionContentElement.textContent = question.content;
        
        // 渲染选项
        this.optionsContainer.innerHTML = '';
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.innerHTML = `
                <input type="radio" name="answer" id="option-${index}" value="${String.fromCharCode(65 + index)}" ${this.selectedAnswers[this.currentQuestionIndex] === String.fromCharCode(65 + index) ? 'checked' : ''}>
                <label for="option-${index}">${option}</label>
            `;
            this.optionsContainer.appendChild(optionElement);
        });
        
        // 清空解析
        this.explanationElement.innerHTML = '';
    }
    
    // 放烟花函数
    createFireworks() {
        const container = document.getElementById('fireworks-container');
        
        // 显示"你真棒"文字
        this.showCongratsText();
        
        // 创建多个烟花
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                this.createSingleFirework(container);
            }, i * 100);
        }
    }
    
    // 显示"你真棒"文字
    showCongratsText() {
        const text = document.createElement('div');
        text.className = 'congrats-text';
        text.textContent = '你真棒';
        document.body.appendChild(text);
        
        // 动画结束后移除
        setTimeout(() => {
            if (text.parentNode) {
                text.parentNode.removeChild(text);
            }
        }, 2000);
    }
    
    // 创建单个烟花
    createSingleFirework(container) {
        // 随机位置
        const x = Math.random() * 80 + 10; // 限制在屏幕中间80%的宽度
        const startY = 100; // 从屏幕底部开始
        const endY = Math.random() * 50 + 10; // 随机上升高度
        
        // 随机颜色
        const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ff9900', '#9900ff'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // 创建烟花上升效果
        const firework = document.createElement('div');
        firework.className = 'firework';
        firework.style.left = `${x}%`;
        firework.style.top = `${startY}%`;
        firework.style.backgroundColor = color;
        firework.style.width = '10px';
        firework.style.height = '10px';
        firework.style.borderRadius = '50%';
        firework.style.transition = 'top 1s ease-out';
        container.appendChild(firework);
        
        // 烟花上升
        setTimeout(() => {
            firework.style.top = `${endY}%`;
        }, 10);
        
        // 上升结束后爆炸
        setTimeout(() => {
            // 创建烟花粒子
            this.createFireworkParticles(container, x, endY, color);
            
            // 移除烟花
            if (firework.parentNode) {
                firework.parentNode.removeChild(firework);
            }
        }, 1000);
    }
    
    // 创建烟花粒子
    createFireworkParticles(container, x, y, color) {
        const particleCount = 100; // 每个烟花的粒子数
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'firework-particle';
            particle.style.left = `${x}%`;
            particle.style.top = `${y}%`;
            particle.style.backgroundColor = color;
            
            // 随机大小
            const size = Math.random() * 6 + 2;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            // 随机方向和距离
            const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.1; // 增加随机性
            const distance = Math.random() * 200 + 100;
            const moveX = Math.cos(angle) * distance;
            const moveY = Math.sin(angle) * distance + Math.random() * 50; // 增加重力效果
            
            // 设置动画
            particle.style.animation = `particle 2.5s ease-out forwards`;
            particle.style.transform = `translate(0, 0)`;
            
            // 添加到容器
            container.appendChild(particle);
            
            // 触发动画
            setTimeout(() => {
                particle.style.transform = `translate(${moveX}px, ${moveY}px)`;
            }, 10);
            
            // 动画结束后移除
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 2500);
        }
    }
    
    submitAnswer() {
        const selectedOption = document.querySelector('input[name="answer"]:checked');
        if (!selectedOption) {
            alert('请选择一个答案');
            return;
        }
        
        const userAnswer = selectedOption.value;
        const question = this.filteredQuestions[this.currentQuestionIndex];
        this.selectedAnswers[this.currentQuestionIndex] = userAnswer;
        
        // 显示答案解析
        let explanationHTML = '';
        const isCorrect = userAnswer === question.answer;
        
        if (isCorrect) {
            explanationHTML = `
                <div class="explanation-header correct">回答正确！</div>
                <div class="explanation-content">${question.explanation}</div>
            `;
            this.correctCount++;
            // 放烟花庆祝
            this.createFireworks();
        } else {
            explanationHTML = `
                <div class="explanation-header wrong">回答错误！</div>
                <div class="explanation-content">
                    <p>正确答案：${question.answer}</p>
                    <p>${question.explanation}</p>
                </div>
            `;
            // 添加到错题记录
            if (!this.wrongQuestions.includes(question.id)) {
                this.wrongQuestions.push(question.id);
            }
        }
        
        this.explanationElement.innerHTML = explanationHTML;
        this.answeredCount++;
        
        // 计算得分
        this.score = Math.round((this.correctCount / this.totalQuestions) * this.totalScore);
        this.updateStats();
        this.renderWrongQuestions();
        
        // 检查是否完成所有题目
        if (this.answeredCount >= this.totalQuestions) {
            this.showResult();
        } else if (isCorrect) {
            // 正确时自动进入下一题
            setTimeout(() => {
                this.nextQuestion();
            }, 1000);
        }
    }
    
    showResult() {
        // 显示最终结果
        let resultHTML = `
            <div class="result-container">
                <h2>练习完成！</h2>
                <div class="result-stats">
                    <p>总题目数：${this.totalQuestions}题</p>
                    <p>正确数：${this.correctCount}题</p>
                    <p>错误数：${this.wrongQuestions.length}题</p>
                    <p>得分：${this.score}/${this.totalScore}分</p>
                    <p>正确率：${Math.round((this.correctCount / this.totalQuestions) * 100)}%</p>
                </div>
                <h3>错题解析：</h3>
                <div class="wrong-questions-detail">
        `;
        
        if (this.wrongQuestions.length === 0) {
            resultHTML += '<p>恭喜你，全部答对了！</p>';
        } else {
            this.wrongQuestions.forEach(questionId => {
                const question = this.questions.find(q => q.id === questionId);
                if (question) {
                    resultHTML += `
                        <div class="wrong-question-item">
                            <h4>第${questionId}题</h4>
                            <p>${question.content}</p>
                            <p>正确答案：${question.answer}</p>
                            <p>解析：${question.explanation}</p>
                        </div>
                    `;
                }
            });
        }
        
        resultHTML += `
                </div>
                <button class="restart-button" onclick="window.location.reload()">重新练习</button>
            </div>
        `;
        
        // 替换内容
        document.querySelector('.question-container').innerHTML = resultHTML;
        document.querySelector('.controls-container').style.display = 'none';
    }
    
    prevQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.renderCurrentQuestion();
        }
    }
    
    nextQuestion() {
        if (this.currentQuestionIndex < this.filteredQuestions.length - 1) {
            this.currentQuestionIndex++;
            this.renderCurrentQuestion();
        }
    }
    
    resetQuiz() {
        window.location.reload();
    }
    
    updateStats() {
        this.scoreElement.textContent = this.score;
        this.answeredElement.textContent = this.answeredCount;
        const accuracy = this.answeredCount > 0 ? Math.round((this.correctCount / this.answeredCount) * 100) : 0;
        this.accuracyElement.textContent = `${accuracy}%`;
    }
    
    renderWrongQuestions() {
        this.wrongListElement.innerHTML = '';
        if (this.wrongQuestions.length === 0) {
            this.wrongListElement.innerHTML = '<li>暂无错题</li>';
            return;
        }
        
        this.wrongQuestions.forEach(questionId => {
            const question = this.questions.find(q => q.id === questionId);
            if (question) {
                const li = document.createElement('li');
                li.textContent = `第${questionId}题：${question.content.substring(0, 50)}...`;
                this.wrongListElement.appendChild(li);
            }
        });
    }
}

// 初始化刷题小程序
new SoftExamQuiz();