# @heking.wu/validate

🚀 一个轻量、零依赖的 JavaScript 校验工具库，提供常见数据格式验证函数，支持 **ESM / CJS** 使用方式，适用于 Web、Node.js 等多种场景。

---

# 📦 安装

```bash
npm install @heking.wu/validate
```

或：

```bash
pnpm add @heking.wu/validate
```

或：

```bash
yarn add @heking.wu/validate
```

---

# 🔥 使用方式

## ESM（推荐）

```js
import { email, mobile } from "@heking.wu/validate";

email("test@example.com"); // true
mobile("13800000000"); // true
```

---

## CommonJS

```js
const { email, mobile } = require("@heking.wu/validate");
```

---

# ✅ API 文档

---

## 📧 email(value)

验证电子邮箱格式。

```js
email("test@example.com"); // true
```

---

## 📱 mobile(value)

验证中国大陆手机号。

```js
mobile("13800000000"); // true
```

---

## 🌐 url(value)

验证 URL 地址。

```js
url("https://example.com"); // true
```

---

## 📅 date(value)

验证是否为有效日期（支持时间戳）。

```js
date("2024-01-01"); // true
date(1704067200000); // true
```

---

## 🧾 dateISO(value)

验证 ISO 日期格式：

- `YYYY-MM-DD`
- `YYYY/MM/DD`

```js
dateISO("2024-01-01"); // true
```

---

## 🔢 number(value)

验证是否为十进制数字。

```js
number("3.14"); // true
```

---

## 🔤 string(value)

是否为字符串。

```js
string("hello"); // true
```

---

## 🔢 digits(value)

是否为整数（仅数字）。

```js
digits("123456"); // true
```

---

## 🪪 idCard(value)

验证中国身份证号码。

```js
idCard("110101199003071234"); // true
```

---

## 🚗 carNo(value)

验证车牌号（支持新能源）。

```js
carNo("京A12345"); // true
```

---

## 💰 amount(value)

验证金额格式（最多 2 位小数）。

```js
amount("99.99"); // true
```

---

## 🇨🇳 chinese(value)

是否仅包含中文字符。

```js
chinese("你好"); // true
```

---

## 🔠 letter(value)

是否仅包含字母。

```js
letter("abc"); // true
```

---

## 🔡 enOrNum(value)

是否为字母或数字。

```js
enOrNum("abc123"); // true
```

---

## 🔍 contains(value, param)

是否包含指定值。

```js
contains("hello world", "world"); // true
```

---

## 📏 range(value, [min, max])

验证数值范围（闭区间）。

```js
range(5, [1, 10]); // true
```

---

## 📐 rangeLength(value, [min, max])

验证字符串或数组长度范围。

```js
rangeLength("hello", [1, 10]); // true
```

---

## ☎️ landline(value)

验证固定电话。

```js
landline("010-12345678"); // true
```

---

## 🧹 empty(value)

判断是否为空，支持：

- undefined
- null
- 空字符串
- 0
- NaN
- 空数组
- 空对象

```js
empty(""); // true
```

---

## 🧠 jsonString(value)

是否为合法 JSON 字符串。

```js
jsonString('{"name":"test"}'); // true
```

---

## 📚 array(value)

是否为数组。

```js
array([]); // true
```

---

## 🧱 object(value)

是否为普通对象。

```js
object({}); // true
```

---

## 🔐 code(value, len = 6)

验证短信验证码（默认 6 位数字）。

```js
code("123456"); // true
code("1234", 4); // true
```

---

## ⚙️ func(value)

是否为函数。

```js
func(() => {}); // true
```

---

## ⏳ promise(value)

是否为 Promise 对象。

```js
promise(fetch("/api")); // true
```

---

## 🖼️ image(value)

是否为图片格式：

支持：

- jpg
- jpeg
- png
- gif
- svg
- webp
- bmp
- jfif 等

```js
image("test.png"); // true
```

---

## 🎬 video(value)

是否为视频格式：

支持：

- mp4
- mov
- m3u8
- avi
- mkv 等

```js
video("demo.mp4"); // true
```

---

## 🧩 regExp(value)

是否为正则对象。

```js
regExp(/test/); // true
```

---

# ⚡ 特性

✅ 零依赖
✅ 体积小
✅ 高性能正则
✅ 支持 Tree Shaking
✅ TypeScript 友好（建议生成 `.d.ts`）
✅ 同时支持 ESM / CJS

---

# 🎯 适用场景

- 表单校验
- 后台管理系统
- 移动端 H5
- Node.js 服务
- 通用工具库

---

# 📄 License

ISC

---

⭐ 如果这个库对你有帮助，欢迎点个 Star！
