# 截图 OCR

Easydict 支持截图翻译和静默截图 OCR，默认使用 Apple Vision OCR 识别图片中的文字。

## 截图翻译

按 `Option + S`，框选需要翻译的区域，Easydict 会识别其中的文字并翻译。

## 静默截图 OCR

按 `Option + Shift + S`，框选需要识别的区域，识别结果会自动复制到剪贴板，不会弹出翻译窗口。

## OCR 引擎

在“设置 → 截图”中可以选择 OCR 方式：

- **Apple Vision OCR（默认）**：同时支持提取二维码。
- **有道 OCR**：可开启有道回退。
- **支持图片的 OpenAI / Codex 模型**：使用 AI 模型识别图片，公式会保留为可编辑的 LaTeX。

## 快捷键

| 操作 | 快捷键 |
| --- | --- |
| 截图翻译 | `Option + S` |
| 静默截图 OCR | `Option + Shift + S` |

可在“设置 → 截图 → 更多快捷键”中修改。

## 权限

截图 OCR 需要在“系统设置 → 隐私与安全性”中为 Easydict 开启**屏幕录制**权限。授权后若仍无效，请重启 Easydict。

## 常见问题

- **截图没有反应**：检查屏幕录制权限。
- **识别结果为空**：确认框选区域内有文字，或尝试更换 OCR 引擎。

更多说明见 [Easydict 使用指南](https://github.com/tisfeng/Easydict/blob/main/docs/user-docs/zh/GUIDE.md)。
