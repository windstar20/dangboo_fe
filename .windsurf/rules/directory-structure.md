---
trigger: manual
---

# 🧭 Frontend Directory Structure Rules (Next.js 15 + FSD Pattern)

## 📌 Overview
이 프로젝트는 **Next.js 15 (App Router)** 와 **Feature-Sliced Design (FSD)** 아키텍처를 기반으로 한다.  
코드는 `도메인 기반(feature/domain)` 으로 분리되며, 각 계층은 명확한 책임을 가진다.  
**Group Route ((dashboard), (public) 등)** 은 현재 버전에서는 사용하지 않는다.  
라우팅은 URL prefix(`/dashboard`, `/recruitment` 등)로 역할을 구분한다.

---