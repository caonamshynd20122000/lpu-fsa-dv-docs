/* ==========================================================================
   LPU x FSA DV Architecture Portal -- Version & Module Registry
   Single source of truth:
     - Add future hardware versions to DV_REGISTRY.versions (e.g., beta, gamma)
     - Flip a module's status to "ready" and set href when its spec page is built
   ========================================================================== */

window.DV_REGISTRY = {
  defaultVersion: "alpha",
  versions: [
    {
      id: "alpha",
      name: "Alpha",
      tag: "v106",
      subtitle: {
        vi: "Nền tảng Silicon INT8 (126/126 PASS)",
        en: "INT8 Silicon Baseline (126/126 PASS)",
        zh: "INT8 硅片基线版本 (126/126 通过)"
      },
      overviewHref: "index.html",
      tiers: [
        {
          id: "L1",
          label: {
            vi: "Tầng 1 · Phần tử cơ bản",
            en: "Tier 1 · Leaf Units",
            zh: "第1层 · 基础算术与存储单元"
          },
          modules: [
            {
              id: "1.1",
              key: "int8-mac-unit",
              name: "Int8MacUnit",
              rtl: "LPU/hdl/verilog/fsa/Int8MacUnit.sv",
              href: "alpha/int8-mac-unit.html",
              status: "ready",
              summary: {
                vi: "Nhân-cộng INT8 + EXP2/EXP_ADD/EXP_S1 (ASIC 13x8 Mult + 33b CPA, 0 chu kỳ)",
                en: "Dual-mode INT8 MAC + Softmax EXP2/EXP_ADD/EXP_S1 (ASIC 13x8 + 33b, 0-cycle)",
                zh: "双模 INT8 乘加与 Softmax 指数计算单元 (ASIC 13x8 乘法器 + 33位加法器，零周期)"
              }
            },
            {
              id: "1.2",
              key: "pe",
              name: "PE",
              rtl: "LPU/hdl/verilog/fsa/PE.sv",
              href: "alpha/pe.html",
              status: "ready",
              summary: {
                vi: "Ô xử lý ASIC chứa Int8MacUnit + 49 FF (reg_0, regShadow, expReg, exp2Done; SWAP 0 bong bóng)",
                en: "ASIC Processing Element: Int8MacUnit + 49 FFs (reg_0, regShadow, expReg, exp2Done; 0-bubble swap)",
                zh: "ASIC 处理单元：Int8MacUnit + 49 个无复位触发器 (主/影子权重零气泡切换 + 32位 expReg)"
              }
            },
            {
              id: "1.3",
              key: "cmp",
              name: "Int32CmpUnit & CMP",
              rtl: "LPU/hdl/verilog/fsa/CMP.sv",
              href: "alpha/cmp.html",
              status: "ready",
              summary: {
                vi: "32 cột biên Bắc: Int32CmpUnit + 68 FF reset + mặt nạ nhân quả k>colIdx + LUT EXP2",
                en: "32 top-edge columns: Int32CmpUnit + 68 reset FFs + causal mask (k>colIdx) + LUT",
                zh: "顶边 32 列比较器：Int32CmpUnit + 68 复位 FF + 因果掩码 (k>colIdx) + LUT"
              }
            },
            {
              id: "1.4",
              key: "int32-acc-unit",
              name: "Int32AccUnit",
              rtl: "LPU/hdl/verilog/fsa/Int32AccUnit.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "Cột cộng dồn INT32 + chuẩn hóa LSE_NORM & bảng nghịch đảo",
                en: "INT32 accumulator column with LSE_NORM and reciprocal LUT",
                zh: "INT32 累加列、LSE_NORM 归一化及倒数查找表"
              }
            },
            {
              id: "1.5",
              key: "delayers",
              name: "Input/OutputDelayer",
              rtl: "LPU/hdl/verilog/fsa/InputDelayer.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "Mảng thanh ghi dịch tam giác tạo/khử độ lệch sóng systolic",
                en: "Triangular shift-register skew/deskew arrays (0..31 cycles)",
                zh: "脉动阵列输入/输出三角移位偏斜与去偏斜寄存器阵"
              }
            },
            {
              id: "1.6",
              key: "sram-local",
              name: "Spad & AccSRAM",
              rtl: "LPU/hdl/verilog/fsa/ScratchPadSRAM.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "ScratchPad 6 KB (4-bank) và AccumulationSRAM 33 x 128 B",
                en: "6 KB 4-bank ScratchPadSRAM and 33x128 B AccumulationSRAM",
                zh: "6 KB 四体便签 SRAM 与 33x128 B 累加 SRAM"
              }
            }
          ]
        },
        {
          id: "L2",
          label: {
            vi: "Tầng 2 · Lõi mảng tính (FSA)",
            en: "Tier 2 · FSA Compute Core",
            zh: "第2层 · FSA 计算核心"
          },
          modules: [
            {
              id: "2.1",
              key: "systolic-array",
              name: "SystolicArray",
              rtl: "LPU/hdl/verilog/fsa/SystolicArray.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "Lưới 32x32 PE (1.024 ô) + dãy 32 cột CMP ở biên Bắc",
                en: "32x32 PE mesh (1,024 PEs) + 32-column top-edge CMP strip",
                zh: "32x32 PE 脉动阵列 (1024 单元) 及顶边 32 列比较器阵列"
              }
            },
            {
              id: "2.2",
              key: "accumulator",
              name: "Accumulator",
              rtl: "LPU/hdl/verilog/fsa/Accumulator.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "32 cột Int32AccUnit ghép giữa đáy mảng systolic và AccSRAM",
                en: "32-column Int32AccUnit array bridging SystolicArray and AccSRAM",
                zh: "连接脉动阵列底部与累加 SRAM 的 32 列累加器阵列"
              }
            },
            {
              id: "2.3",
              key: "matrix-ctrl",
              name: "MatrixEngineController",
              rtl: "LPU/hdl/verilog/fsa/MatrixEngineController.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "4 FSM song song điều phối LOAD_SHADOW, GEMM và ATTENTION",
                en: "4 parallel MatrixControlFSMs overlapping LOAD_SHADOW & GEMM",
                zh: "4 路并行矩阵控制状态机，实现影子加载与 GEMM 重叠执行"
              }
            },
            {
              id: "2.4",
              key: "fsa-core",
              name: "FSA",
              rtl: "LPU/hdl/verilog/fsa/FSA.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "Lõi động cơ ma trận 32x32 hoàn chỉnh (Tầng 1 + 2.1..2.3)",
                en: "Complete 32x32 Dual-Mode INT8 Matrix Engine core",
                zh: "完整的 32x32 双模 INT8 矩阵引擎核心"
              }
            }
          ]
        },
        {
          id: "L3",
          label: {
            vi: "Tầng 3 · Frontend & DMA (AXI4FSA)",
            en: "Tier 3 · AXI4FSA Frontend",
            zh: "第3层 · 前端译码与内部 DMA"
          },
          modules: [
            {
              id: "3.1",
              key: "raw-inst-q",
              name: "RegMap & RawInstQ",
              rtl: "LPU/hdl/verilog/fsa/Queue512_UInt32.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "Đệm AXI4 CSR và FIFO 512 từ lệnh 32-bit thô",
                en: "AXI4 register mapper buffer and 512-entry 32-bit raw instruction FIFO",
                zh: "AXI4 寄存器映射缓冲与 512 项 32 位原始指令队列"
              }
            },
            {
              id: "3.2",
              key: "decoder",
              name: "InstructionMerger & Decoder",
              rtl: "LPU/hdl/verilog/fsa/Decoder.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "Gom 4w DMA / 3w Matrix và giải mã in-order sang 2 hàng đợi",
                en: "4-word DMA / 3-word Matrix merger and in-order instruction decoder",
                zh: "4 字 DMA / 3 字矩阵指令拼接器与按序译码器"
              }
            },
            {
              id: "3.3",
              key: "semaphores",
              name: "Semaphores & Ehr",
              rtl: "LPU/hdl/verilog/fsa/Semaphores.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "8 semaphore phần cứng đồng bộ phụ thuộc giữa DMA và Matrix",
                en: "8 hardware semaphores synchronizing DMA and Matrix pipelines",
                zh: "同步 DMA 与矩阵流水线的 8 路硬件信号量"
              }
            },
            {
              id: "3.4",
              key: "inst-queues",
              name: "MxInstQ & DmaInstQ",
              rtl: "LPU/hdl/verilog/fsa/Queue2_DMAInstruction.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "Hàng đợi lệnh Matrix (sâu 8) và DMA (2 entry ở Alpha)",
                en: "Post-decoder Matrix (depth 8) and DMA (depth 2 in Alpha) queues",
                zh: "译码后矩阵指令队列 (深度 8) 与 DMA 指令队列 (Alpha 深度 2)"
              }
            },
            {
              id: "3.5",
              key: "dma-internal",
              name: "DMA (8x LSQ)",
              rtl: "LPU/hdl/verilog/fsa/DMA.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "RequestPartitioner + 8x LoadQueue + 8x StoreQueue (64-bit)",
                en: "Burst partitioner and 8x 64-bit Load/Store queues",
                zh: "突发拆分器与 8 通道 64 位加载/存储队列"
              }
            },
            {
              id: "3.6",
              key: "axi4-fsa",
              name: "AXI4FSA",
              rtl: "LPU/hdl/verilog/fsa/AXI4FSA.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "Khối tăng tốc FSA hoàn chỉnh (1 AXI4-32b CSR + 8 DMA 64b)",
                en: "Top-level AXI4FSA accelerator (1x 32b CSR + 8x 64b DMA)",
                zh: "顶层 AXI4FSA 加速器 (1 路 32b CSR + 8 路 64b DMA)"
              }
            }
          ]
        },
        {
          id: "L4",
          label: {
            vi: "Tầng 4 · Cầu nối Bus FPGA",
            en: "Tier 4 · FPGA Bus Bridges",
            zh: "第4层 · FPGA 总线桥与互连"
          },
          modules: [
            {
              id: "4.1",
              key: "tlul-axi32",
              name: "tlul128_to_axi4_32b",
              rtl: "LPU/fpga/rtl/tlul128_to_axi4_32bit_bridge.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "Cầu 128-bit TL-UL sang 32-bit AXI4 cho đường cấu hình CSR",
                en: "128-bit TL-UL to 32-bit AXI4 single-outstanding CSR bridge",
                zh: "128 位 TL-UL 转 32 位 AXI4 CSR 控制桥"
              }
            },
            {
              id: "4.2",
              key: "fsa-wide-dma",
              name: "fsa_wide_dma",
              rtl: "LPU/fpga/rtl/fsa_wide_dma.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "8 kênh DMA -> 4 cổng DDR4 64b (32 B/cyc) + 1 cổng SRAM 128b",
                en: "8-ch DMA router: 4x 64b DDR4 ports (32 B/cyc) + 128b SRAM bridge",
                zh: "8 通道 DMA 路由器：4 路 64b DDR4 端口 + 128b SRAM 桥"
              }
            },
            {
              id: "4.3",
              key: "ddr4-mux",
              name: "tlul_axi256 & ddr4_mux",
              rtl: "LPU/fpga/rtl/ddr4_axi_mux.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "Đường CPU truy cập DDR4 256-bit và bộ ghép cổng JTAG",
                en: "CPU 256-bit DDR4 bridge and JTAG shared-port arbiter",
                zh: "CPU 256 位 DDR4 桥与 JTAG 共享端口仲裁器"
              }
            }
          ]
        },
        {
          id: "L5",
          label: {
            vi: "Tầng 5 · Phân hệ CPU & SRAM",
            en: "Tier 5 · CPU Subsystem",
            zh: "第5层 · CPU 与片上存储子系统"
          },
          modules: [
            {
              id: "5.1",
              key: "lpu-subsys",
              name: "LPUChiselSubsystem",
              rtl: "LPU/hdl/verilog/rvv/design/RvvCore.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "CoreTlul RV32IMF + ITCM 1MB + DTCM 256KB + Xbar + SRAM 1MB",
                en: "RV32IMF CoreTlul, 1 MB ITCM, 256 KB DTCM, 128b Xbar, 1 MiB SRAM",
                zh: "RV32IMF 处理器核、1MB ITCM、256KB DTCM、128b 交叉开关与 1MiB SRAM"
              }
            }
          ]
        },
        {
          id: "L6",
          label: {
            vi: "Tầng 6 · SoC & Bo mạch VCU118",
            en: "Tier 6 · SoC & FPGA Top",
            zh: "第6层 · SoC 与 VCU118 顶层"
          },
          modules: [
            {
              id: "6.1",
              key: "lpu-soc",
              name: "lpu_soc",
              rtl: "LPU/fpga/rtl/lpu_soc.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "Toàn bộ SoC ghép CPU + Bridges + AXI4FSA + Wide DMA + SRAM",
                en: "Integrated SoC connecting CPU subsystem, bridges, FSA, and SRAM",
                zh: "集成 CPU 子系统、总线桥、FSA 与片上 SRAM 的顶层 SoC"
              }
            },
            {
              id: "6.2",
              key: "chip-vcu118",
              name: "chip_vcu118",
              rtl: "LPU/fpga/rtl/chip_vcu118.sv",
              href: null,
              status: "planned",
              summary: {
                vi: "Top-level FPGA VU9P: lpu_soc (100MHz) + MIG DDR4 (300MHz) + JTAG",
                en: "VU9P FPGA top-level: lpu_soc (100 MHz), MIG DDR4 (300 MHz), SMC",
                zh: "VU9P FPGA 顶层封装：lpu_soc (100MHz)、MIG DDR4 (300MHz) 与智能互连"
              }
            }
          ]
        }
      ]
    }
  ]
};
