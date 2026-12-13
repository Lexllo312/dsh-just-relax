/* Generated from src/client/index.ts by scripts/build.mjs — do not edit directly. */
window.__ModuleLoader__.load({
  id: "dsh-just-relax",
  factory(require) {
    const module = { exports: {} };
    const exports = module.exports;
    "use strict";
    var __create = Object.create;
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __getProtoOf = Object.getPrototypeOf;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __export = (target, all) => {
      for (var name in all)
        __defProp(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames(from))
          if (!__hasOwnProp.call(to, key) && key !== except)
            __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
      // If the importer is in node compatibility mode or this is not an ESM
      // file that has been converted to a CommonJS file using a Babel-
      // compatible transform (i.e. "__esModule" has not been set), then set
      // "default" to the CommonJS "module.exports" for node compatibility.
      isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
      mod
    ));
    var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

    // src/client/index.ts
    var index_exports = {};
    __export(index_exports, {
      apply: () => apply,
      inject: () => inject
    });
    module.exports = __toCommonJS(index_exports);
    var React2 = __toESM(require("react"), 1);

    // src/client/dock-card.ts
    var React = __toESM(require("react"), 1);

    // src/client/assets.ts
    var EGG_ICON = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAFbUlEQVR42u2ba2xURRTHfx2MiU8exkTxgaJGEXwQq6mlFg1gEHMNJWitURHTGMhoicQPPqLRiJUPKEEyaQxYItCCSJAypbWIxEKroqRUfCESbVEgiBqTajQSLn7YabJZ986d3b193Lb/L233nJm5998z5zWzMIQhDGrkpfvQk/4wIB+4DrgE6NRKVA8KAjzpPwo8BYxLo98I1GglagYkAZ70JwEtDuNWAUu0Et/EnQCR8ve9juPmAq2e9Jd50i8dSBbQAYzJYb52oBXYoZXYFEcCTkU492agUivxeZy2QJSYCWzxpP/AYLWAdBZRpZXYNlgsIJ1FNHnSXxFXAvYB9wFPAl05rFnuSb86jgR8BGwAlgKlwAc5rDvXk/4zcSPgwqTfG7QSd5q8QZnwlykqPek/FicCxqZxmO8CErgRQCuRB3hAleOcizzpz+hPBByz6N5kXjAQhhQNzAfKgP0h658PbPCkf39/CYMrgHKL/ivAcxnMPxWYDcxz0F0L/AJcaqztb+AQcABo10ps7g0CSoH1Fv0uYLpJdzPB08DiHJ9VaSUe741yuAG4yzLmGPCEiQiZ4AgwOsfn/RVYCTRrJd7vKQLuAKqBy0LGTsswFC42lhAljgP1gNZKvBdlR+geoC6s8tNKTMwgfZ4KrEkJp1GiFtiilXgnZwIMCeuAMO/cYhxjo+N6zwKVPejUu4BvTV5yGPgHOAkc1ErUZUpAAbANOMdh4Te0EgvCrEErkedJfzXwUB9EvD+BCq3EKicCDAmzgNcc/AHAdvMf/syBhGVARR+Ffk8rUe+UCWolNmklLjdm5bLHlzomSxVAockPyoD8dOPMZ0UkmrTNERFQ4mwBSQ89A9jquMBOrcTkqHsLxnLKgCkmTGcbUt/WSjySUS2glWgw9fwuB/ViT/q7gJsjtdsEobVaiXKTjD1oCrFPM5zq66yKIa1EnVai2DGtLQJeDtsOORCxz6TOEigw61wP7HGY4sucOkJaiTdNTyAM0z3pv9CLzm0sMD5E51RqBimy3I8LHYuil3rhxSd70q8n0XM8I0R3iXMe4GiOk4AdwOkWtVvCQmMOyAdeNWl5GFq1EkWRNkW1Eq0O8bw4qihg9vo0ExbXmMjk8vL7geczygQztIS93V2hdGEHmBMS3opNH+AC4DxgFDASOBcYAVwMXJRDwTRHK5E2XT8tIlPcbiHgavOSqXnBeGC2J/2dwG09tEV2A/O1EnuDFKIi4EeL7MyAbVEV1fYIQKVWItRRR0XAlRbZnqS0trvrVG/Mu6ewUCvhEqojI+B2i6w5yVfMM+VwT7z8H0ANsM44Z3qFAE/6JcBEi5NbbfSmAA8b5xYVfgc2Ahu1Elkd1ERhAYWOelcBt0b04kdJ9CQbtRJNuUwUBQF3O+qNyaK7c9z8PAr8BPwAdGgl1kdlQlEQMM6Wv6RYgNWPaCWaIUbH4570i0JUmkLCYTc6+uLlo7gfYNv/X5A4Ue7GSYvuCWJ6QaLAIluulUhuPvxrK1NjR4DJ30sCxLVaibf4f1c2CMPiaAELsF+mSBe6gjAqVgR40i8HZllUPg6oyoIwMm4WYKvBu1L2fjcOw8C5J2i71dFG8MnMiYFCwNk4dl1TtsChwXBT9EBAUbTbpLO2s8gBQUCHRdZpkV0bCwI86YdVdDZnd9AiuyEuFjDcIvtZK9Fmkdt8wIS4EHCFRfZVyNjfLLLRnvQnxIEAW1n7XcjYvyyyEcBZcSDgGovse8L7drbQOjwOBHRaevCfYD/daSdxlJYOLX3xXYJsCFhO+ubk6yEOkKSLUkfS9A5epL98cdIhFBYCi0gcWW0FVgbk/7Y5Zhp/0qaV+JAhDGEIfYH/AGKyo7dqP+LiAAAAAElFTkSuQmCC";
    var EGG_FALLBACK = "🥚";
    var BALL_ICON = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBzdGFuZGFsb25lPSJubyI/PjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIgImh0dHA6Ly93d3cudzMub3JnL0dyYXBoaWNzL1NWRy8xLjEvRFREL3N2ZzExLmR0ZCI+PHN2ZyB0PSIxNzkyODIxOTE0MjM2IiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjU4MzkiIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCI+PHBhdGggZD0iTTY2NC4xMDYgMzkuOTI4Yy0yNjEuNDA2LTg0LjQxOS01NDIuNjk3IDU5LjYwMS02MjcuMTE1IDMyMS4wMDYtODQuNDE5IDI2MS4zNDYgNTkuNjAxIDU0Mi43MDMgMzIwLjk0NSA2MjcuMTIzIDI2MS40MDYgODQuMzU0IDU0Mi42OTctNTkuNjA3IDYyNy4xMTUtMzIxLjAwOSA4NC40MTktMjYxLjQwNi01OS42MDEtNTQyLjY5Ny0zMjAuOTQ1LTYyNy4xMTV2MCAwek02MDMuOTU1IDI5My44NTZsMTQ0LjgxMS00Ny4zMjEtMC4xMi05My45NjZjOTYuOTQyIDYzLjg2MiAxNjMuMTg0IDE2My40ODUgMTg2LjE2OCAyNzQuNzgzbC04NS42OTEtMzMuNTEzLTk2LjU4NyAxMTcuODcxLTEwNi41NTEtNi4yNjUtNzYuNTExLTEwNC45MTQgMzQuNDg0LTEwNi42NzV6TTUzMy45NTMgODIuMTM3bC01NS43MTEgNzcuMDA1IDg5Ljc2NSAxMjMuMDk4LTMzLjU3NCAxMDQuMTI0LTEyNS4xNjMgNDAuOTMyLTg4LjgtNTcuMTA3LTguNjMzLTE1Mi4wNTMtOTEuNTk4LTI0LjIwMmM4NC40NzgtNzYuNTExIDE5Ny4zMDEtMTE3LjkzMSAzMTMuNzE0LTExMS43OTJ2MCAwek0xNjMuMzEgNjAyLjA4NmwtNTIuNDg3IDc1Ljc4NWMtMzcuMTU5LTkwLjUwMS00NC4xNTQtMTkzLjc3MS0xMi41MjYtMjkzLjk0NGw0OS45MzIgNjEuMDYxYy01LjY1NyAzMC4yOTEtNy4zMDIgNjAuNzU5LTUuMjkxIDkwLjg3MiAwLjYwNiA4LjQ0OCAxLjQ1NiAxNi45NjQgMi42MTEgMjUuNDE5IDAuMTIgMC44NDggMC45NzYgMy4xMDUgMy4xNjQgMi45NzcgMi4wNzAtMC4xOCAyLjkxNy0yLjM3IDIuOTE3LTMuMTA1LTAuMjM4LTguMzI5LTAuMjM4LTE2LjcyNSAwLjI0NS0yNS4wNTkgMS4wOTItMjcuMzA4IDUuNzE4LTU0Ljc0IDEzLjI2MS04MS44MDZsMTM0Ljg5Ny01Mi40MzEgODcuMzQgNTYuMjAyIDAuMjQ1IDEyOC4yMTMtNzguNCA1OS42NTktMTQ1LjkwNi00My44NTN6TTM3OC4wMDggOTI2LjAyMmMtNDcuODA0LTE1LjQ1LTkwLjc0Ni0zOC44MDUtMTI4LjU3My02Ny42MzVsNzUuMDQ1LTI2LjIxMWMyNi41MjEgMTUuNDQyIDU0LjU1OCAyNy4zNjggODMuNDQ2IDM1LjYzNSA4LjE1IDIuMzc1IDE2LjQ4MSA0LjQzOCAyNC44MTcgNi4xNDUgMC44NDggMC4xODYgMy4yODQgMC4wNjAgMy44OTEtMS45NDQgMC40ODktMi4wNzAtMS4yNzctMy41MjUtMS45NDQtMy44MzItNy45MDUtMi42MTctMTUuNzUzLTUuNTM3LTIzLjQ3Ni04LjY5Ni0yNi43MDUtMTAuODg2LTUyLjA2Ni0yNS40ODMtNzYuMDI5LTQzLjAwMmwtMy4xNjQtMTQwLjU1NCA3Ny4zMDgtNTguNzQ4IDEyNS42NTQgNDAuNTYgMjguNDY1IDkzLjM1OS05MS43NzcgMTIxLjY0MiA1MS40NSA3My41MjhjLTQ3LjkyMyAxLjQwNS05Ni45NDItNC42NzYtMTQ1LjExMS0yMC4yNDZ2MCAwek03NDIuMDE0IDg3OS43OTRsMS41MjItODIuODMyYzE0Ljk1OS0xMi4zNDcgMjkuMTkyLTI1LjQyNyA0MS45LTM5Ljg5NyA1LjY1Ny02LjMyOSAxMS4wMDgtMTMuMDE1IDE2LjE3Ny0xOS43NjggMC41NDgtMC42NjggMS40NjItMi45NzctMC4wNjAtNC4zMTUtMS42NDItMS40LTMuNzctMC40MjktNC4yNTQgMC4xMi01Ljg0IDUuOTU2LTExLjczNSAxMS44NTYtMTguMDA0IDE3LjUxNC0xNC4yMzIgMTMuMDE1LTI5Ljk4NiAyNC42MzItNDYuNDY4IDM1LjM5N2wtMTMzLjI1Ni00NS45NzgtMjkuNTYtOTYuODI0IDcyLjQ5Ny0xMDAuMTczIDEwNy44MzQgNi4zMjYgODIuMjI5IDEyOC4yNzMgODcuNDYyLTIyLjg2OGMtMzMuMjY1IDk2LjU3OC05Ny4zNzQgMTc0LjI0NC0xNzguMDI0IDIyNS4wMjh2MCAwek03NDIuMDE0IDg3OS43OTR6IiBmaWxsPSIjMjcyNjM2IiBwLWlkPSI1ODQwIj48L3BhdGg+PC9zdmc+";
    var RICE_ICON = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBzdGFuZGFsb25lPSJubyI/PjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIgImh0dHA6Ly93d3cudzMub3JnL0dyYXBoaWNzL1NWRy8xLjEvRFREL3N2ZzExLmR0ZCI+PHN2ZyB0PSIxNzkyODIxNTEwMTA3IiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjE5MDEiIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCI+PHBhdGggZD0iTTY3NC4xIDMwMi40Yy0xLjggMC0zLjctMC40LTUuNS0xLjMtNi4yLTMtOC43LTEwLjUtNS43LTE2LjZsODYuNC0xNzYuMmMzLTYuMiAxMC41LTguNyAxNi42LTUuNyA2LjIgMyA4LjcgMTAuNSA1LjcgMTYuNmwtODYuNCAxNzYuMmMtMi4xIDQuNC02LjUgNy0xMS4xIDd6TTcyOC40IDMxNS42Yy0zLjMgMC02LjYtMS4zLTktMy45LTQuNy01LTQuNS0xMi44IDAuNS0xNy41IDIxLjktMjAuOCAxMzEuNC0xMjQuNiAxMzguNi0xMjkuOSA1LjUtNC4xIDEzLjMtMyAxNy40IDIuNSA0LjEgNS41IDMgMTMuMi0yLjQgMTcuMy02LjMgNS4xLTg1IDc5LjQtMTM2LjUgMTI4LjEtMi41IDIuMy01LjYgMy40LTguNiAzLjR6IiBmaWxsPSIjQjM2OTQ1IiBwLWlkPSIxOTAyIj48L3BhdGg+PHBhdGggZD0iTTIzMi4yIDU0Mi4zYy0xOC43LTE3LjctMzAuNC00Mi44LTMwLjQtNzAuNiAwLTUzLjYgNDMuNS05Ny4xIDk3LjEtOTcuMWgwLjFjLTEuOS03LjctMy0xNS43LTMtMjMuOSAwLTUzLjYgNDMuNS05Ny4xIDk3LjEtOTcuMSAxNi4yIDAgMzEuNSA0IDQ0LjkgMTEgMTIuOS0zOC40IDQ5LjItNjYuMSA5Mi02Ni4xczc5LjEgMjcuNyA5MiA2Ni4xYzEzLjQtNyAyOC43LTExIDQ0LjktMTEgNTMuNiAwIDk3LjEgNDMuNSA5Ny4xIDk3LjEgMCA4LjMtMSAxNi4zLTMgMjMuOWgwLjFjNTMuNiAwIDk3LjEgNDMuNSA5Ny4xIDk3LjEgMCAyMy44LTguNSA0NS41LTIyLjcgNjIuNGwtMjgyIDE2Mi4yLTMyMS4zLTE1NHoiIGZpbGw9IiNGRkZDRTciIHAtaWQ9IjE5MDMiPjwvcGF0aD48cGF0aCBkPSJNNjk2LjYgNDI4LjVjLTMuMSAwLTYuMS0xLjEtOC41LTMuNEw2NTcgMzk1LjdjLTUtNC43LTUuMi0xMi42LTAuNS0xNy41IDQuNy01IDEyLjYtNS4yIDE3LjUtMC41bDMxLjEgMjkuNGM1IDQuNyA1LjIgMTIuNiAwLjUgMTcuNS0yLjQgMi42LTUuNyAzLjktOSAzLjl6TTM3NC40IDQ1N2MtMy4xIDAtNi4xLTEuMS04LjUtMy40LTUtNC43LTUuMi0xMi42LTAuNS0xNy41bDI5LjQtMzEuMWM0LjctNSAxMi42LTUuMiAxNy41LTAuNSA1IDQuNyA1LjIgMTIuNiAwLjUgMTcuNWwtMjkuNCAzMS4xYy0yLjQgMi42LTUuNyAzLjktOSAzLjl6TTU0MS4xIDM5Mi4yYy0zLjEgMC02LjEtMS4xLTguNS0zLjRsLTMxLjEtMjkuNGMtNS00LjctNS4yLTEyLjYtMC41LTE3LjUgNC43LTUgMTIuNi01LjIgMTcuNS0wLjVsMzEuMSAyOS40YzUgNC43IDUuMiAxMi42IDAuNSAxNy41LTIuNCAyLjYtNS43IDMuOS05IDMuOXoiIGZpbGw9IiNGRUY3QkQiIHAtaWQ9IjE5MDQiPjwvcGF0aD48cGF0aCBkPSJNNjIwLjYgOTE2LjloNzUuM2M0LjggMCA4LjctMy45IDguNy04Ljd2LTkwLjVsLTIyIDExLjZjMTE0LjUtNTUuNyAxOTQuMi0xNzIgMTk3LjUtMzA3LjIgMC4xLTQuOS0zLjgtOC45LTguNy04LjloLTY4NGMtNC45IDAtOC44IDQtOC43IDguOSAzLjQgMTM1LjIgODMgMjUxLjQgMTk3LjUgMzA3LjJsLTIyLTExLjZ2OTAuNWMwIDQuOCAzLjkgOC43IDguNyA4LjdoMTgwLjMiIGZpbGw9IiNGRkE5QzAiIHAtaWQ9IjE5MDUiPjwvcGF0aD48cGF0aCBkPSJNODY5IDUxMy4ySDE4OS42Yy00LjkgMC04LjggNC04LjcgOC45IDAuNiAyNC4xIDMuNyA0Ny42IDguOSA3MC4yaDY3OC45YzUuMy0yMi42IDguMy00Ni4xIDguOS03MC4yIDAuMi00LjktMy43LTguOS04LjYtOC45eiIgZmlsbD0iI0VFNzc5OCIgcC1pZD0iMTkwNiI+PC9wYXRoPjxwYXRoIGQ9Ik04NzEuNiA1MTMuMkg3NDcuOWMtMS40IDE2LjQtMC42IDMzLjYtMS41IDUwLTIuOSA1Mi45LTI2IDEwMy4zLTU4LjQgMTQ1LjItMzIuNCA0MS45LTczLjkgNzYtMTE3LjEgMTA2LjUtNC40IDM0LTguOCA2OC0xMy4zIDEwMmgxMzguM2M0LjggMCA4LjctMy45IDguNy04Ljd2LTkwLjVMNzAyIDgxOWMxMDQuMS01OSAxNzUuMS0xNjkuNSAxNzguMy0yOTYuOSAwLjItNC45LTMuOC04LjktOC43LTguOXoiIGZpbGw9IiNCMTJDNDciIG9wYWNpdHk9Ii4xIiBwLWlkPSIxOTA3Ij48L3BhdGg+PHBhdGggZD0iTTg4MC41IDUwMC4yaC0xM2MyLjUtOS4zIDMuOS0xOC45IDMuOS0yOC43IDAtNTUuNS00MS40LTEwMS40LTk0LjgtMTA4LjYgMC41LTQuMSAwLjctOC4zIDAuNy0xMi41IDAtMjIuMS02LjYtNDIuNy0xNy45LTU5LjkgNDUuNC00Mi44IDEwOC45LTEwMi4yIDExNC42LTEwNi43IDUuNC00LjEgNi41LTExLjkgMi40LTE3LjMtNC4xLTUuNS0xMS45LTYuNi0xNy40LTIuNS02LjQgNC44LTg1LjYgNzkuMi0xMTUuNSAxMDcuNC0xMC05LjYtMjEuNy0xNy4zLTM0LjctMjIuNUw3NzIuMyAxMTljMy02LjIgMC41LTEzLjYtNS43LTE2LjYtNi4xLTMtMTMuNi0wLjUtMTYuNiA1LjdsLTY1LjcgMTM0LjFjLTUuNC0wLjgtMTAuOS0xLjMtMTYuNi0xLjMtMTMgMC0yNi4xIDIuNC0zOC4yIDYuOS0xOC0zNy42LTU2LjEtNjItOTguNi02MnMtODAuNSAyNC40LTk4LjYgNjJjLTEyLjItNC42LTI1LjItNi45LTM4LjItNi45LTYwLjMgMC0xMDkuNCA0OS4xLTEwOS40IDEwOS42IDAgNC4yIDAuMiA4LjMgMC43IDEyLjUtNTMuNSA3LjItOTQuOCA1My4xLTk0LjggMTA4LjYgMCA5LjggMS40IDE5LjQgMy45IDI4LjdoLTE0LjZjLTYuOSAwLTEyLjQgNS42LTEyLjQgMTIuNSAwIDY5LjQgMTkuNyAxMzYuOSA1Ni44IDE5NS4xIDMwLjIgNDcuNCA3MC44IDg3IDExOC41IDExNS44djkyLjFzNC41IDEyLjQgMTEuMyAxMi40aDE4OC43YzYuOSAwIDEyLjQtNS42IDEyLjQtMTIuNHMtNS42LTEyLjQtMTIuNC0xMS44SDM2Ny4xdi02Ni42czIuMyAxLjQgMy43IDIuMWM2LjEgMyAxMy40IDAuNSAxNi41LTUuNiAzLjEtNiAwLjctMTMuNC01LjMtMTYuNkwzNjIuMyA4MDdjLTQ3LjgtMjcuMi04OC41LTY1LjctMTE4LjMtMTEyLjQtMTcuOC0yNy45LTMxLjMtNTguMi00MC4yLTg5LjRoNTcyLjFjNi45LTAuNCAxMi40LTUuOSAxMi40LTEyLjhTNzc1LjkgNTgxIDc3NS45IDU4MUgxOTcuN3MtNS44LTM3LjMtNi41LTU2LjVoNjc2LjFjLTIuMiA2MS0yMC4zIDExOS40LTUyLjcgMTcwLjEtMjkuOCA0Ni43LTcwLjQgODUuMi0xMTguMyAxMTIuNGwtMTkuNyAxMC40Yy02IDMuMi04LjQgMTAuNS01LjMgMTYuNiAzLjEgNiAxMC40IDguNSAxNi41IDUuNiAxLjQtMC43IDMuOC0yLjEgMy44LTIuMVY5MDRINjIyYy02LjcgMC0xMi41IDUuMS0xMi43IDExLjgtMC4yIDYuOCA1LjMgMTIuNCAxMi4xIDEyLjRoODMuN2M2LjkgMCAxMi40LTUuNiAxMi40LTEyLjR2LTkyLjFjNDcuNy0yOC45IDg4LjMtNjguNCAxMTguNS0xMTUuOCAzNy4yLTU4LjMgNTYuOC0xMjUuOCA1Ni44LTE5NS4yIDAuMS02LjktNS41LTEyLjUtMTIuMy0xMi41eiBtLTY2NS40LTI4LjZjMC00Ni41IDM3LjgtODQuNCA4NC4zLTg0LjRoMC4yYzUuNCAwIDEwLjQtMy41IDEyLTkuMiAwLjYtMi4yIDAuNS00LjUtMC4xLTYuNi0xLjctNi43LTIuNS0xMy41LTIuNS0yMC40IDAtNDYuNiAzNy45LTg0LjQgODQuNC04NC40IDEzLjcgMCAyNi43IDMuMiAzOC44IDkuNCAxLjYgMC44IDMuNCAxLjUgNS4yIDEuNiA1LjkgMC4zIDEwLjgtMy4zIDEyLjUtOC40IDExLjYtMzQuNCA0My43LTU3LjUgODAtNTcuNXM2OC40IDIzLjEgODAgNTcuNWMxLjcgNS4xIDYuNiA4LjcgMTIuNSA4LjQgMS44LTAuMSAzLjYtMC43IDUuMy0xLjYgMTIuMS02LjMgMjUuMS05LjQgMzguOC05LjQgNDYuNiAwIDg0LjQgMzcuOSA4NC40IDg0LjQgMCA2LjktMC44IDEzLjgtMi41IDIwLjQtMC41IDIuMi0wLjcgNC41LTAuMSA2LjYgMS42IDUuNiA2LjYgOS4xIDEyIDkuMWgwLjJjNDYuNSAwLjEgODQuMyAzNy45IDg0LjMgODQuNCAwIDkuOC0xLjcgMTkuNS01IDI4LjZIMjIwLjFjLTMuMy04LjktNS0xOC41LTUtMjguNXoiIHAtaWQ9IjE5MDgiPjwvcGF0aD48L3N2Zz4=";
    function createLazySprite(src) {
      const sprite = {
        image: null,
        ready: false,
        loaded: false,
        ensure() {
          if (sprite.loaded) return sprite;
          sprite.loaded = true;
          try {
            if (typeof Image === "function") {
              const image = new Image();
              image.onload = () => {
                sprite.ready = true;
              };
              image.onerror = () => {
                sprite.ready = false;
              };
              image.src = src;
              sprite.image = image;
            }
          } catch {
            sprite.ready = false;
          }
          return sprite;
        }
      };
      return sprite;
    }
    var RICE = createLazySprite(RICE_ICON);
    var BALL = createLazySprite(BALL_ICON);
    function drawSprite(context, sprite, cx, cy, size) {
      if (!sprite.ready || !sprite.image) return false;
      context.drawImage(sprite.image, cx - size / 2, cy - size / 2, size, size);
      return true;
    }

    // src/client/dom.ts
    var BORDER = "1px solid var(--dsw-alias-border-l1, rgba(128, 128, 128, 0.24))";
    var LABEL = "var(--dsw-alias-label-secondary, #8a8f98)";
    var STRONG = "var(--dsw-alias-label-primary, #1f2328)";
    var DANGER = "var(--dsw-alias-state-error-primary, #e04b4b)";
    var RING = "var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, #4d6bfe))";
    var STORAGE = {
      snake: "dsh.justRelax.snake.best",
      breakout: "dsh.justRelax.breakout.best"
    };
    function readBest(mode) {
      try {
        const value = Number(window.localStorage.getItem(STORAGE[mode]));
        return Number.isFinite(value) && value > 0 ? value : 0;
      } catch {
        return 0;
      }
    }
    function writeBest(mode, value) {
      try {
        window.localStorage.setItem(STORAGE[mode], String(value));
      } catch {
      }
    }
    var PALETTE_CACHE = /* @__PURE__ */ new WeakMap();
    function palette(canvas) {
      const now = typeof performance !== "undefined" ? performance.now() : Date.now();
      const cached = PALETTE_CACHE.get(canvas);
      if (cached && now - cached.at < 250) return cached.colors;
      let styles = null;
      try {
        styles = window.getComputedStyle(canvas);
      } catch {
        styles = null;
      }
      const pick = (name, fallback) => {
        if (!styles) return fallback;
        const value = styles.getPropertyValue(name).trim();
        return value || fallback;
      };
      const colors = {
        ink: pick("--dsw-alias-label-primary", "#3a3f47"),
        brand: pick("--dsw-alias-state-business-primary", pick("--dsw-alias-brand-primary", "#4d6bfe")),
        good: pick("--dsw-alias-state-success-primary", "#3f9d63"),
        bad: pick("--dsw-alias-state-error-primary", "#e04b4b")
      };
      PALETTE_CACHE.set(canvas, { at: now, colors });
      return colors;
    }
    function isEditing(event) {
      const target = event?.target;
      if (!target) return false;
      if (target.isContentEditable === true) return true;
      if (typeof target.closest === "function" && target.closest('[contenteditable="true"], [contenteditable=""]')) {
        return true;
      }
      return typeof target.tagName === "string" && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName.toUpperCase());
    }
    function hasBlockingOverlay() {
      try {
        if (typeof document === "undefined") return false;
        const overlays = document.querySelectorAll(
          '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"]'
        );
        for (let i = 0; i < overlays.length; i += 1) {
          const el = overlays[i];
          if (typeof el.closest === "function" && el.closest("[data-just-relax]")) continue;
          const rect = el.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) return true;
        }
      } catch {
        return false;
      }
      return false;
    }
    function isInteractiveFocus(allowedElement) {
      try {
        const active = document.activeElement;
        if (!active || active === document.body || active === document.documentElement) return false;
        if (allowedElement && (active === allowedElement || allowedElement.contains(active))) return false;
        if (active.isContentEditable === true) return true;
        if (typeof active.matches === "function") {
          return active.matches('button, a[href], input, textarea, select, [role="button"], [role="menuitem"], [role="option"], [tabindex]');
        }
      } catch {
        return false;
      }
      return false;
    }
    function blurControl() {
      try {
        const active = document.activeElement;
        if (active && active !== document.body && typeof active.blur === "function") {
          active.blur();
        }
      } catch {
      }
    }
    function roundRect(context, x, y, width, height, radius) {
      const r = Math.min(radius, width / 2, height / 2);
      context.beginPath();
      context.moveTo(x + r, y);
      context.arcTo(x + width, y, x + width, y + height, r);
      context.arcTo(x + width, y + height, x, y + height, r);
      context.arcTo(x, y + height, x, y, r);
      context.arcTo(x, y, x + width, y, r);
      context.closePath();
    }
    function paintBoard(context, dims, ink) {
      context.globalAlpha = 0.08;
      context.fillStyle = ink;
      for (let y = 0; y < dims.rows; y += 1) {
        for (let x = 0; x < dims.cols; x += 1) {
          roundRect(context, x * dims.step, y * dims.step, dims.cell, dims.cell, 2);
          context.fill();
        }
      }
      context.globalAlpha = 1;
    }

    // src/client/heatmap.ts
    var DEFAULT_COLS = 53;
    var DEFAULT_ROWS = 7;
    var DEFAULT_CELL = 10;
    var DEFAULT_GAP = 3;
    function makeDims(cols, rows, cell, gap) {
      const c = Math.max(6, Math.round(cols));
      const r = Math.max(4, Math.round(rows));
      const s = Math.max(2, cell);
      const g = Math.max(0, gap);
      return {
        cols: c,
        rows: r,
        cell: s,
        gap: g,
        step: s + g,
        w: c * s + (c - 1) * g,
        h: r * s + (r - 1) * g
      };
    }
    var DOCK = makeDims(DEFAULT_COLS, DEFAULT_ROWS, DEFAULT_CELL, DEFAULT_GAP);
    function noise(x, y) {
      let n = x * 374761393 + y * 668265263 ^ 1597334677;
      n = (n ^ n >>> 13) * 1274126177;
      n = (n ^ n >>> 16) >>> 0;
      return n / 4294967295;
    }
    function levelOf(x, y) {
      const r = noise(x, y);
      if (r < 0.44) return 0;
      if (r < 0.7) return 1;
      if (r < 0.86) return 2;
      if (r < 0.95) return 3;
      return 4;
    }
    var HEAT_RAMP = [20, 40, 65, 100];
    var HEAT_EMPTY = "color-mix(in srgb, var(--dsw-alias-label-primary, #3a3f47) 5%, transparent)";
    var HEAT_FUTURE = "color-mix(in srgb, var(--dsw-alias-label-primary, #3a3f47) 3%, transparent)";
    function heatFill(level) {
      if (!(level > 0)) return HEAT_EMPTY;
      const share = HEAT_RAMP[Math.min(level, HEAT_RAMP.length) - 1];
      return "color-mix(in srgb, var(--dsw-alias-state-business-primary, #4d6bfe) " + share + "%, transparent)";
    }
    function gridStart(referenceDate = /* @__PURE__ */ new Date()) {
      const today = new Date(referenceDate);
      today.setHours(0, 0, 0, 0);
      const start = new Date(today);
      start.setDate(today.getDate() - ((DOCK.cols - 1) * 7 + today.getDay()));
      return { today, start };
    }
    function dayAt(start, col, row) {
      const day = new Date(start);
      day.setDate(start.getDate() + col * 7 + row);
      return day;
    }
    function dayKey(day) {
      return day.getFullYear() + "-" + (day.getMonth() + 1) + "-" + day.getDate();
    }
    function collectActivity(snapshot) {
      const counts = /* @__PURE__ */ Object.create(null);
      let total = 0;
      let list = snapshot;
      if (list instanceof Map) {
        list = Array.from(list.values());
      } else if (list && !Array.isArray(list) && typeof list === "object") {
        const record = list;
        const nested = record.byId || record.items || record.sessions || record.list || record.rows || record.entries;
        if (nested instanceof Map) list = Array.from(nested.values());
        else if (Array.isArray(nested)) list = nested;
        else if (nested && typeof nested === "object") list = Object.values(nested);
        else list = Object.values(record);
      }
      if (!Array.isArray(list)) return { counts, total };
      for (let i = 0; i < list.length; i += 1) {
        const item = list[i];
        if (!item || typeof item !== "object") continue;
        if (item.blank === true) continue;
        const raw = item.updatedAt ?? item.lastActivityAt ?? item.lastTurnAt ?? item.lastMessageAt ?? item.modifiedAt ?? item.mtime ?? item.createdAt ?? item.time ?? item.at;
        if (raw === void 0 || raw === null) continue;
        const when = raw instanceof Date ? raw : new Date(typeof raw === "number" ? raw : String(raw));
        if (Number.isNaN(when.getTime())) continue;
        const key = dayKey(when);
        counts[key] = (counts[key] || 0) + 1;
        total += 1;
      }
      return { counts, total };
    }
    function levelForCount(count) {
      if (count <= 0) return 0;
      if (count === 1) return 1;
      if (count <= 3) return 2;
      if (count <= 8) return 3;
      return 4;
    }
    function monthMarks(locale, start, cols) {
      let format;
      try {
        format = new Intl.DateTimeFormat(locale, { month: "short" });
      } catch {
        format = new Intl.DateTimeFormat(void 0, { month: "short" });
      }
      const marks = [];
      let previous = -1;
      for (let col = 0; col < cols; col += 1) {
        const day = new Date(start);
        day.setDate(start.getDate() + col * 7);
        const month = day.getMonth();
        if (month === previous) continue;
        marks.push({ col, text: format.format(day) });
        previous = month;
      }
      return marks;
    }

    // src/client/i18n.ts
    var EN = {
      "egg.title": "Juuuuust Relax",
      "egg.hint": "Click or press Enter to start Snake",
      "egg.label": "Just Relax: start the mini game",
      "back": "Back to heatmap",
      "switch.snake": "Snake",
      "switch.breakout": "Breakout",
      "score": "Score",
      "best": "Best",
      "pause": "Paused",
      "over": "Game over",
      "over.hint": "Press R to play again",
      "restart": "Restart",
      "hint.snake": "arrows or WASD steer - hold to speed up - edges wrap - space pause - eat +10",
      "hint.breakout": "left/right or A/D move the paddle - space pause"
    };
    var ZH = {
      "egg.title": "放～轻～松",
      "egg.hint": "点击或按 Enter 开始贪吃蛇",
      "egg.label": "Just Relax：开始小游戏",
      "back": "返回热力图",
      "switch.snake": "贪吃蛇",
      "switch.breakout": "打砖块",
      "score": "得分",
      "best": "最高",
      "pause": "已暂停",
      "over": "游戏结束",
      "over.hint": "按 R 再来一局",
      "restart": "重新开始",
      "hint.snake": "↑ ↓ ← → 或 WASD 转向 · 长按加速 · 穿墙 · 空格 暂停 · 每吃一份 +10",
      "hint.breakout": "← → 或 A / D 控制挡板 · 空格 暂停"
    };
    function scoreText(tr, hud) {
      return tr("score", EN.score) + " " + hud.score + " · " + tr("best", EN.best) + " " + hud.best;
    }
    function browserLocale() {
      try {
        return navigator.language || "en";
      } catch {
        return "en";
      }
    }
    function isZhLocale(locale) {
      return typeof locale === "string" && locale.toLowerCase().indexOf("zh") === 0;
    }

    // src/client/games/breakout.ts
    function createBreakout(dims, options = {}) {
      const { cols, rows, cell, step, w, h: h2 } = dims;
      const random = options.random ?? Math.random;
      const held = /* @__PURE__ */ new Set();
      const state = { score: 0, over: false, paused: false, dirty: true, level: 1, lives: 3 };
      const paddleW = Math.max(3, Math.min(6, Math.round(cols * 0.22)));
      const paddleSpeed = Math.max(20, Math.min(46, Math.round(cols * 1.15)));
      const paddle = { x: (cols - paddleW) / 2, w: paddleW, speed: paddleSpeed };
      const ball = { x: cols / 2, y: rows - 2.4, vx: 0, vy: -11, r: 0.42 };
      let speed = 11;
      let bricks = [];
      let left = 0;
      const fillBricks = () => {
        const maxBrickRows = Math.max(1, rows - 3);
        const brickRows = Math.min(3, maxBrickRows, 1 + state.level);
        bricks = [];
        left = 0;
        for (let y = 0; y < brickRows; y += 1) {
          const row = [];
          for (let x = 0; x < cols; x += 1) {
            row.push(1);
            left += 1;
          }
          bricks.push(row);
        }
      };
      const normalize = () => {
        const magnitude = Math.hypot(ball.vx, ball.vy) || 1;
        ball.vx = ball.vx / magnitude * speed;
        ball.vy = ball.vy / magnitude * speed;
        const floor = speed * 0.42;
        if (Math.abs(ball.vy) < floor) {
          ball.vy = (ball.vy >= 0 ? 1 : -1) * floor;
          ball.vx = Math.sqrt(Math.max(0, speed * speed - floor * floor)) * (ball.vx < 0 ? -1 : 1);
        }
      };
      const serve = () => {
        paddle.x = (cols - paddle.w) / 2;
        ball.x = cols / 2;
        ball.y = Math.max(bricks.length + ball.r + 0.2, rows - 2.4);
        ball.vx = (random() * 0.7 - 0.35) * speed;
        ball.vy = -speed;
        normalize();
      };
      const steer = (seconds) => {
        if (held.has("ArrowLeft") || held.has("KeyA")) paddle.x -= paddle.speed * seconds;
        if (held.has("ArrowRight") || held.has("KeyD")) paddle.x += paddle.speed * seconds;
        if (paddle.x < 0) paddle.x = 0;
        if (paddle.x > cols - paddle.w) paddle.x = cols - paddle.w;
      };
      const collideBrick = (prevX, prevY) => {
        const minX = Math.max(0, Math.floor(ball.x - ball.r));
        const maxX = Math.min(cols - 1, Math.floor(ball.x + ball.r));
        const minY = Math.max(0, Math.floor(ball.y - ball.r));
        const maxY = Math.min(bricks.length - 1, Math.floor(ball.y + ball.r));
        let hit = null;
        for (let by = minY; by <= maxY; by += 1) {
          for (let bx = minX; bx <= maxX; bx += 1) {
            if (!bricks[by][bx]) continue;
            const nearX = Math.max(bx, Math.min(ball.x, bx + 1));
            const nearY = Math.max(by, Math.min(ball.y, by + 1));
            const dx = ball.x - nearX;
            const dy = ball.y - nearY;
            const distSq = dx * dx + dy * dy;
            if (distSq <= ball.r * ball.r && (!hit || distSq < hit.distSq)) {
              hit = { bx, by, dx, dy, distSq };
            }
          }
        }
        if (!hit) return;
        bricks[hit.by][hit.bx] = 0;
        left -= 1;
        state.score += 10;
        state.dirty = true;
        if (Math.abs(hit.dx) > Math.abs(hit.dy)) {
          ball.vx = hit.dx >= 0 ? Math.abs(ball.vx) : -Math.abs(ball.vx);
        } else if (Math.abs(hit.dy) > Math.abs(hit.dx)) {
          ball.vy = hit.dy >= 0 ? Math.abs(ball.vy) : -Math.abs(ball.vy);
        } else if (Math.floor(prevX) !== hit.bx && Math.floor(prevY) === hit.by) {
          ball.vx = -ball.vx;
        } else {
          ball.vy = -ball.vy;
        }
        if (left <= 0) {
          state.level += 1;
          state.dirty = true;
          speed = Math.min(20, speed + 3);
          fillBricks();
          const safeY = Math.min(rows - 1 - ball.r - 0.1, bricks.length + ball.r + 0.05);
          if (ball.y < safeY) {
            ball.y = safeY;
            ball.vy = Math.abs(ball.vy);
          }
        }
      };
      const integrate = (seconds) => {
        const prevX = ball.x;
        const prevY = ball.y;
        ball.x += ball.vx * seconds;
        ball.y += ball.vy * seconds;
        if (ball.x < ball.r) {
          ball.x = ball.r;
          ball.vx = Math.abs(ball.vx);
        }
        if (ball.x > cols - ball.r) {
          ball.x = cols - ball.r;
          ball.vx = -Math.abs(ball.vx);
        }
        if (ball.y < ball.r) {
          ball.y = ball.r;
          ball.vy = Math.abs(ball.vy);
        }
        collideBrick(prevX, prevY);
        if (ball.vy > 0 && prevY + ball.r <= rows - 1 + 0.35 && ball.y + ball.r >= rows - 1) {
          const inX = ball.x >= paddle.x - ball.r && ball.x <= paddle.x + paddle.w + ball.r;
          if (inX && ball.y < rows) {
            ball.y = rows - 1 - ball.r;
            ball.vy = -Math.abs(ball.vy);
            ball.vx += (ball.x - (paddle.x + paddle.w / 2)) * 5;
            ball.vx = Math.max(-speed * 0.9, Math.min(speed * 0.9, ball.vx));
          }
        }
        if (ball.y - ball.r > rows) {
          state.lives -= 1;
          state.dirty = true;
          if (state.lives <= 0) {
            state.over = true;
            return;
          }
          serve();
        }
        normalize();
      };
      fillBricks();
      serve();
      return {
        get score() {
          return state.score;
        },
        get over() {
          return state.over;
        },
        get paused() {
          return state.paused;
        },
        get dirty() {
          return state.dirty;
        },
        get lives() {
          return state.lives;
        },
        get level() {
          return state.level;
        },
        get paddleX() {
          return paddle.x;
        },
        get paddleW() {
          return paddle.w;
        },
        get ball() {
          return ball;
        },
        get brickRows() {
          return bricks.length;
        },
        get bricksLeft() {
          return left;
        },
        clearDirty() {
          state.dirty = false;
        },
        down(event) {
          const code = event.code;
          if (state.over) return false;
          if (code === "Space") {
            if (event.repeat) return true;
            state.paused = !state.paused;
            if (state.paused) held.clear();
            state.dirty = true;
            return true;
          }
          if (state.paused) return false;
          if (code === "ArrowLeft" || code === "KeyA" || code === "ArrowRight" || code === "KeyD") {
            held.add(code);
            return true;
          }
          return false;
        },
        up(event) {
          if (event?.code) held.delete(event.code);
        },
        release() {
          held.clear();
        },
        step(dt) {
          if (state.paused || state.over) return;
          const seconds = Math.min(dt, 60) / 1e3;
          steer(seconds);
          let remaining = seconds;
          let guard = 0;
          while (remaining > 0 && guard < 32) {
            const slice = Math.min(remaining, 4e-3);
            remaining -= slice;
            guard += 1;
            integrate(slice);
            if (state.over) return;
          }
        },
        draw(context, canvas) {
          context.clearRect(0, 0, w, h2);
          const paint = palette(canvas);
          paintBoard(context, dims, paint.ink);
          context.globalAlpha = 0.5;
          context.fillStyle = paint.good;
          for (let y = 0; y < bricks.length; y += 1) {
            for (let x = 0; x < cols; x += 1) {
              if (!bricks[y][x]) continue;
              roundRect(context, x * step, y * step, cell, cell, 2);
              context.fill();
            }
          }
          context.globalAlpha = 0.95;
          context.fillStyle = paint.brand;
          roundRect(context, paddle.x * step, (rows - 1) * step, paddle.w * step - dims.gap, cell, 4);
          context.fill();
          const cx = ball.x * step;
          const cy = ball.y * step;
          const ballSize = Math.max(8, ball.r * cell * 2.4);
          context.globalAlpha = 0.95;
          if (BALL.ready && BALL.image) {
            context.beginPath();
            context.arc(cx, cy, ballSize * 0.46, 0, Math.PI * 2);
            context.fillStyle = "#f5f6f8";
            context.fill();
          }
          if (!drawSprite(context, BALL, cx, cy, ballSize)) {
            const radius = Math.max(2.6, ball.r * cell);
            context.beginPath();
            context.arc(cx, cy, radius, 0, Math.PI * 2);
            context.fillStyle = paint.bad;
            context.fill();
            context.fillStyle = paint.good;
            context.beginPath();
            context.ellipse(cx + radius * 0.45, cy - radius * 0.95, radius * 0.5, radius * 0.28, -0.5, 0, Math.PI * 2);
            context.fill();
          }
          context.globalAlpha = 1;
        }
      };
    }

    // src/client/games/snake.ts
    var TURNS = {
      ArrowUp: { x: 0, y: -1 },
      KeyW: { x: 0, y: -1 },
      ArrowDown: { x: 0, y: 1 },
      KeyS: { x: 0, y: 1 },
      ArrowLeft: { x: -1, y: 0 },
      KeyA: { x: -1, y: 0 },
      ArrowRight: { x: 1, y: 0 },
      KeyD: { x: 1, y: 0 }
    };
    var HOLD_MIN = 45;
    var ACCEL = 0.05;
    var RELAX = 0.06;
    function createSnake(dims, options = {}) {
      const { cols, rows, cell, step, w, h: h2 } = dims;
      const random = options.random ?? Math.random;
      const state = { score: 0, over: false, paused: false, dirty: true };
      let body = [];
      let dir = { x: 1, y: 0 };
      let queued = [];
      let food = { x: 0, y: 0 };
      let carry = 0;
      let base = 150;
      let interval = 150;
      const held = /* @__PURE__ */ new Set();
      const freeCells = () => {
        const taken = /* @__PURE__ */ new Set();
        body.forEach(([x, y]) => taken.add(x + "," + y));
        const free = [];
        for (let y = 0; y < rows; y += 1) {
          for (let x = 0; x < cols; x += 1) {
            if (!taken.has(x + "," + y)) free.push([x, y]);
          }
        }
        return free;
      };
      const placeFood = () => {
        const free = freeCells();
        if (!free.length) {
          state.over = true;
          state.dirty = true;
          return;
        }
        const pick = free[Math.floor(random() * free.length)] || free[0];
        food = { x: pick[0], y: pick[1] };
      };
      const reset = () => {
        const y = Math.floor(rows / 2);
        const x = Math.floor(cols / 2);
        body = [
          [x, y],
          [x - 1, y],
          [x - 2, y]
        ].filter((entry) => entry[0] >= 0);
        dir = { x: 1, y: 0 };
        queued = [];
        carry = 0;
        base = 150;
        interval = 150;
        held.clear();
        state.score = 0;
        state.over = false;
        state.paused = false;
        state.dirty = true;
        placeFood();
      };
      const tick = () => {
        if (queued.length) {
          const next = queued.shift();
          if (next.x !== -dir.x || next.y !== -dir.y) dir = next;
        }
        const head = body[0];
        const nx = (head[0] + dir.x + cols) % cols;
        const ny = (head[1] + dir.y + rows) % rows;
        const grows = nx === food.x && ny === food.y;
        const limit = grows ? body.length : body.length - 1;
        for (let i = 0; i < limit; i += 1) {
          if (body[i][0] === nx && body[i][1] === ny) {
            state.over = true;
            state.dirty = true;
            return;
          }
        }
        body.unshift([nx, ny]);
        if (grows) {
          state.score += 10;
          state.dirty = true;
          base = Math.max(70, 150 - Math.floor(state.score / 25) * 8);
          if (held.size === 0 && interval > base) interval = base;
          placeFood();
        } else {
          body.pop();
        }
      };
      reset();
      return {
        get score() {
          return state.score;
        },
        get over() {
          return state.over;
        },
        get paused() {
          return state.paused;
        },
        get dirty() {
          return state.dirty;
        },
        get interval() {
          return interval;
        },
        get baseInterval() {
          return base;
        },
        get head() {
          return body[0];
        },
        get food() {
          return food;
        },
        get length() {
          return body.length;
        },
        clearDirty() {
          state.dirty = false;
        },
        down(event) {
          const code = event.code;
          if (state.over) return false;
          if (code === "Space") {
            if (event.repeat) return true;
            state.paused = !state.paused;
            if (state.paused) held.clear();
            state.dirty = true;
            return true;
          }
          if (state.paused) return false;
          const turn = TURNS[code];
          if (!turn) return false;
          const last = queued.length ? queued[queued.length - 1] : dir;
          if (turn.x === -last.x && turn.y === -last.y) return true;
          held.add(code);
          if (turn.x === last.x && turn.y === last.y) return true;
          if (queued.length < 2) queued.push(turn);
          return true;
        },
        up(event) {
          if (event?.code) held.delete(event.code);
        },
        release() {
          held.clear();
        },
        step(dt) {
          if (state.paused || state.over) return;
          const clamped = Math.min(dt, 100);
          if (held.size > 0) interval = Math.max(HOLD_MIN, interval - ACCEL * clamped);
          else if (interval < base) interval = Math.min(base, interval + RELAX * clamped);
          else if (interval > base) interval = base;
          carry += clamped;
          while (carry >= interval) {
            carry -= interval;
            tick();
            if (state.over) return;
          }
        },
        draw(context, canvas) {
          context.clearRect(0, 0, w, h2);
          const paint = palette(canvas);
          paintBoard(context, dims, paint.ink);
          const spriteSize = Math.max(8, cell * 1.15);
          const half = spriteSize / 2;
          const fx = Math.max(half, Math.min(w - half, food.x * step + cell / 2));
          const fy = Math.max(half, Math.min(h2 - half, food.y * step + cell / 2));
          context.globalAlpha = 0.95;
          if (!drawSprite(context, RICE, fx, fy, spriteSize)) {
            const radius = Math.max(2.6, cell * 0.38);
            context.beginPath();
            context.arc(fx, fy, radius, 0, Math.PI * 2);
            context.fillStyle = paint.bad;
            context.fill();
            context.fillStyle = paint.good;
            context.beginPath();
            context.ellipse(fx + radius * 0.45, fy - radius * 0.95, radius * 0.5, radius * 0.28, -0.5, 0, Math.PI * 2);
            context.fill();
          }
          body.forEach(([x, y], index) => {
            context.globalAlpha = index === 0 ? 0.95 : 0.6;
            context.fillStyle = index === 0 ? paint.brand : paint.good;
            roundRect(context, x * step, y * step, cell, cell, 2);
            context.fill();
          });
          context.globalAlpha = 1;
        }
      };
    }

    // src/client/games/loop.ts
    function runLoop(canvas, dims, mode, hooks) {
      const context = canvas.getContext("2d");
      if (!context) return null;
      if (mode === "snake") RICE.ensure();
      else BALL.ensure();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(dims.w * dpr);
      canvas.height = Math.round(dims.h * dpr);
      canvas.style.width = dims.w + "px";
      canvas.style.height = dims.h + "px";
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const game = mode === "snake" ? createSnake(dims) : createBreakout(dims);
      let live = true;
      let raf = 0;
      let last = performance.now();
      const publish = () => {
        const stored = readBest(mode);
        if (game.score > stored) writeBest(mode, game.score);
        hooks.onHud({
          score: game.score,
          best: Math.max(stored, game.score),
          paused: game.paused,
          over: game.over,
          lives: typeof game.lives === "number" ? game.lives : null
        });
      };
      const frame = (now) => {
        if (!live) return;
        const dt = Math.min(now - last, 250);
        last = now;
        game.step(dt);
        game.draw(context, canvas);
        if (game.dirty) {
          game.clearDirty();
          publish();
        }
        raf = window.requestAnimationFrame(frame);
      };
      raf = window.requestAnimationFrame(frame);
      game.clearDirty();
      publish();
      const onKeyDown = (event) => {
        if (isEditing(event) || hasBlockingOverlay()) return;
        if (event.metaKey || event.ctrlKey || event.altKey) return;
        if (event.key === "Escape") {
          event.preventDefault();
          hooks.onExit();
          return;
        }
        if (game.over && (event.key === "r" || event.key === "R")) {
          event.preventDefault();
          hooks.onRestart();
          return;
        }
        if (game.down(event)) event.preventDefault();
      };
      const onKeyUp = (event) => {
        game.up(event);
      };
      const onBlur = () => {
        game.release();
      };
      window.addEventListener("keydown", onKeyDown);
      window.addEventListener("keyup", onKeyUp);
      window.addEventListener("blur", onBlur);
      return {
        destroy() {
          live = false;
          window.cancelAnimationFrame(raf);
          window.removeEventListener("keydown", onKeyDown);
          window.removeEventListener("keyup", onKeyUp);
          window.removeEventListener("blur", onBlur);
        }
      };
    }

    // src/client/dock-card.ts
    var h = React.createElement;
    var { useEffect, useMemo, useRef, useState } = React;
    var S = {
      wrap: {
        display: "flex",
        justifyContent: "center",
        width: "100%",
        maxWidth: "100%",
        boxSizing: "border-box",
        padding: "2px var(--dsh-composer-side-clearance, 16px) 6px"
      },
      card: {
        display: "flex",
        flexDirection: "column",
        gap: 6,
        maxWidth: "100%",
        boxSizing: "border-box",
        padding: "8px 10px 6px",
        borderRadius: 12,
        border: BORDER,
        background: "transparent",
        position: "relative"
      },
      scroller: { maxWidth: "100%", overflowX: "auto", overflowY: "hidden" },
      boardWrap: { position: "relative", width: DOCK.w, height: DOCK.h },
      grid: {
        display: "grid",
        gridTemplateColumns: "repeat(" + DOCK.cols + ", " + DOCK.cell + "px)",
        gridAutoRows: DOCK.cell + "px",
        gap: DOCK.gap + "px",
        width: DOCK.w,
        height: DOCK.h
      },
      cell: { display: "block", width: DOCK.cell, height: DOCK.cell, borderRadius: 2 },
      egg: {
        width: DOCK.cell,
        height: DOCK.cell,
        padding: 0,
        margin: 0,
        border: 0,
        background: "transparent",
        cursor: "pointer",
        fontSize: 11,
        lineHeight: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        outlineColor: RING
      },
      eggIcon: { width: "100%", height: "100%", objectFit: "contain", display: "block", pointerEvents: "none" },
      months: { position: "relative", width: DOCK.w, height: 12 },
      month: {
        position: "absolute",
        top: 0,
        fontSize: 10,
        lineHeight: "12px",
        color: LABEL,
        whiteSpace: "nowrap",
        transform: "translateX(-3px)"
      },
      tooltip: {
        position: "absolute",
        bottom: "calc(100% + 8px)",
        left: 18 * DOCK.step - 96,
        zIndex: 30,
        padding: "7px 10px",
        borderRadius: 8,
        border: BORDER,
        background: "var(--dsw-alias-bg-overlay, #ffffff)",
        boxShadow: "0 8px 22px rgba(0, 0, 0, 0.14)",
        pointerEvents: "none",
        whiteSpace: "nowrap"
      },
      tooltipTitle: {
        fontStyle: "italic",
        fontFamily: 'Georgia, "Times New Roman", serif',
        fontSize: 13,
        color: STRONG
      },
      tooltipHint: { marginTop: 2, fontSize: 11, color: LABEL },
      head: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 },
      back: {
        border: 0,
        background: "transparent",
        padding: 0,
        cursor: "pointer",
        fontSize: 11,
        color: LABEL,
        fontFamily: "inherit",
        outlineColor: RING
      },
      chip: {
        border: BORDER,
        background: "transparent",
        borderRadius: 999,
        padding: "1px 8px",
        cursor: "pointer",
        fontSize: 11,
        color: LABEL,
        fontFamily: "inherit",
        outlineColor: RING
      },
      foot: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
        fontSize: 11,
        color: LABEL
      },
      hint: { opacity: 0.85, textAlign: "right" },
      scoreRow: { display: "flex", alignItems: "center", gap: 6, minWidth: 0 },
      lives: { color: DANGER, fontSize: 11, letterSpacing: "1px", lineHeight: 1 },
      restart: {
        border: BORDER,
        background: "transparent",
        borderRadius: 999,
        padding: "1px 8px",
        cursor: "pointer",
        fontSize: 11,
        color: STRONG,
        fontFamily: "inherit",
        outlineColor: RING
      },
      overlay: {
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        background: "color-mix(in srgb, var(--dsw-alias-bg-base, #ffffff) 74%, transparent)",
        borderRadius: 6,
        zIndex: 3
      },
      overTitle: { fontSize: 13, fontWeight: 600, color: STRONG },
      overHint: { fontSize: 11, color: LABEL }
    };
    var noopSessionsHook = (_selector) => null;
    var noopSessionHook = (_selector) => null;
    var selectSessions = (snapshot) => snapshot && typeof snapshot === "object" ? snapshot.byId || snapshot : null;
    var selectSessionBlank = (snapshot) => snapshot && typeof snapshot.blank === "boolean" ? snapshot.blank : null;
    function JustRelax(rawProps) {
      const props = rawProps || {};
      const skin = props.skin || null;
      const getLocale = typeof props.getLocale === "function" ? props.getLocale : browserLocale;
      const tr = (key, fallback) => {
        if (typeof props.t === "function") {
          try {
            const value = props.t(key);
            if (typeof value === "string" && value.length > 0 && value !== key) return value;
          } catch {
          }
        }
        if (typeof props.tr === "function") return props.tr(key, fallback);
        return fallback;
      };
      const useSessionsHook = typeof props.useSessions === "function" ? props.useSessions : noopSessionsHook;
      const useSessionHook = typeof props.useSession === "function" ? props.useSession : noopSessionHook;
      const sessionsSnapshot = useSessionsHook(selectSessions);
      const selectedBlank = useSessionHook(selectSessionBlank);
      const [view, setView] = useState("idle");
      const [run, setRun] = useState(0);
      const [hud, setHud] = useState({ score: 0, best: 0, paused: false, over: false, lives: null });
      const [hover, setHover] = useState(false);
      const [iconFailed, setIconFailed] = useState(false);
      const [skinActive, setSkinActive] = useState(() => skin ? !!skin.isSkinActive() : false);
      const canvasRef = useRef(null);
      const eggRef = useRef(null);
      useEffect(() => {
        if (!skin || typeof skin.subscribe !== "function") return void 0;
        setSkinActive(!!skin.isSkinActive());
        return skin.subscribe(() => setSkinActive(!!skin.isSkinActive()));
      }, [skin]);
      const locale = getLocale();
      const zhLike = isZhLocale(locale);
      const world = useMemo(() => gridStart(), []);
      const activity = useMemo(() => collectActivity(sessionsSnapshot), [sessionsSnapshot]);
      const marks = useMemo(() => monthMarks(locale, world.start, DOCK.cols), [locale, world]);
      const cells = useMemo(() => {
        const out = [];
        const live = activity.total > 0;
        for (let y = 0; y < DOCK.rows; y += 1) {
          for (let x = 0; x < DOCK.cols; x += 1) {
            const day = dayAt(world.start, x, y);
            const future = day.getTime() > world.today.getTime();
            const level = future ? 0 : live ? levelForCount(activity.counts[dayKey(day)] || 0) : levelOf(x, y);
            out.push({ x, y, level, future, egg: x === 18 && y === 3 });
          }
        }
        return out;
      }, [activity, world]);
      const start = (mode) => {
        blurControl();
        setHud({ score: 0, best: readBest(mode), paused: false, over: false, lives: mode === "breakout" ? 3 : null });
        setRun((value) => value + 1);
        setHover(false);
        setView(mode);
      };
      useEffect(() => {
        if (!hover || view !== "idle") return void 0;
        const onKey = (event) => {
          if (event.key !== "Enter" || event.metaKey || event.ctrlKey || event.altKey) return;
          if (isEditing(event) || hasBlockingOverlay() || isInteractiveFocus(eggRef.current)) return;
          event.preventDefault();
          event.stopPropagation();
          start("snake");
        };
        window.addEventListener("keydown", onKey, true);
        return () => window.removeEventListener("keydown", onKey, true);
      }, [hover, view]);
      useEffect(() => {
        if (view === "idle") return void 0;
        const canvas = canvasRef.current;
        if (!canvas) return void 0;
        const loop = runLoop(canvas, DOCK, view, {
          onHud: setHud,
          onExit: () => setView("idle"),
          onRestart: () => setRun((value) => value + 1)
        });
        if (!loop) return void 0;
        return () => loop.destroy();
      }, [view, run]);
      const blank = typeof selectedBlank === "boolean" ? selectedBlank : props.session && typeof props.session.blank === "boolean" ? props.session.blank : null;
      if (skinActive || blank !== true) return null;
      if (view === "idle") {
        return h(
          "div",
          { style: S.wrap, "data-just-relax": "dock" },
          h(
            "div",
            { style: S.card, "data-window-drag-controls": "" },
            hover ? h(
              "div",
              { style: S.tooltip },
              h(
                "div",
                { style: Object.assign({}, S.tooltipTitle, { fontStyle: zhLike ? "normal" : "italic" }) },
                tr("egg.title", EN["egg.title"])
              ),
              h("div", { style: S.tooltipHint }, tr("egg.hint", EN["egg.hint"]))
            ) : null,
            h(
              "div",
              { style: S.scroller },
              h(
                "div",
                { style: S.boardWrap },
                h(
                  "div",
                  { style: S.grid, role: "presentation" },
                  cells.map(
                    (cell) => cell.egg ? h(
                      "button",
                      {
                        key: "egg",
                        ref: eggRef,
                        type: "button",
                        "aria-label": tr("egg.label", EN["egg.label"]),
                        title: tr("egg.title", EN["egg.title"]),
                        onClick: () => start("snake"),
                        onFocus: () => setHover(true),
                        onBlur: () => setHover(false),
                        onMouseEnter: () => setHover(true),
                        onMouseLeave: () => setHover(false),
                        style: S.egg
                      },
                      iconFailed ? EGG_FALLBACK : h("img", {
                        src: EGG_ICON,
                        alt: "",
                        draggable: false,
                        onError: () => setIconFailed(true),
                        style: S.eggIcon
                      })
                    ) : h("span", {
                      key: cell.x + ":" + cell.y,
                      "data-level": cell.level,
                      "data-future": cell.future ? "" : void 0,
                      style: Object.assign({}, S.cell, {
                        background: cell.future ? HEAT_FUTURE : heatFill(cell.level)
                      })
                    })
                  )
                )
              ),
              h(
                "div",
                { style: Object.assign({}, S.months, { marginTop: 6 }) },
                marks.map(
                  (mark) => h("span", { key: mark.col, style: Object.assign({}, S.month, { left: mark.col * DOCK.step }) }, mark.text)
                )
              )
            )
          )
        );
      }
      return h(
        "div",
        { style: S.wrap, "data-just-relax": "dock" },
        h(
          "div",
          { style: S.card, "data-window-drag-controls": "" },
          h(
            "div",
            { style: S.head },
            h("button", { type: "button", style: S.back, onClick: () => setView("idle") }, "← " + tr("back", EN.back)),
            h(
              "button",
              { type: "button", style: S.chip, onClick: () => start(view === "snake" ? "breakout" : "snake") },
              view === "snake" ? tr("switch.breakout", EN["switch.breakout"]) : tr("switch.snake", EN["switch.snake"])
            )
          ),
          h(
            "div",
            { style: S.scroller },
            h(
              "div",
              { style: S.boardWrap },
              h("canvas", {
                ref: canvasRef,
                "data-window-drag-exclude": "",
                style: {
                  width: DOCK.w,
                  height: DOCK.h,
                  display: "block",
                  borderRadius: 6,
                  cursor: "default"
                }
              }),
              hud.over ? h(
                "div",
                { style: S.overlay },
                h("div", { style: S.overTitle }, tr("over", EN.over)),
                h("div", { style: S.overHint }, tr("over.hint", EN["over.hint"]))
              ) : hud.paused ? h("div", { style: S.overlay }, h("div", { style: S.overTitle }, tr("pause", EN.pause))) : null
            )
          ),
          h(
            "div",
            { style: S.foot },
            h(
              "span",
              { style: S.scoreRow },
              hud.over ? h(
                "button",
                { type: "button", style: S.restart, onClick: () => start(view) },
                tr("restart", EN.restart)
              ) : null,
              h("span", null, scoreText(tr, hud)),
              hud.lives !== null && hud.lives > 0 ? h("span", { style: S.lives }, "♥".repeat(hud.lives)) : null
            ),
            h(
              "span",
              { style: S.hint },
              view === "snake" ? tr("hint.snake", EN["hint.snake"]) : tr("hint.breakout", EN["hint.breakout"])
            )
          )
        )
      );
    }

    // src/client/skin-overlay.ts
    var SKIN_HEAT = ".dsh-claude-home-heat";
    var SKIN_CELL = ".dsh-claude-home-heat-cell";
    var SKIN_PANEL = ".dsh-claude-home-panel, [data-dsh-claude-home-panel]";
    var SKIN_SAMPLE = ".dsh-claude-home-sample, .dsh-claude-home-sample-panel";
    var BAND_H = 20;
    function createSkinEgg(tr, getLocale) {
      const resolveLocale = typeof getLocale === "function" ? getLocale : browserLocale;
      const listeners = /* @__PURE__ */ new Set();
      let anchored = false;
      let skinPanelVisible = false;
      let started = false;
      let host = null;
      let layer = null;
      let egg = null;
      let tip = null;
      let tipTitle = null;
      let tipHint = null;
      let tipKeys = false;
      let canvas = null;
      let statusOverlay = null;
      let statusTitle = null;
      let statusHint = null;
      let chips = null;
      let band = null;
      let back = null;
      let scoreChip = null;
      let livesChip = null;
      let modeChip = null;
      let restartChip = null;
      let dims = null;
      let surface = "var(--dsw-alias-bg-base, #ffffff)";
      let bandH = BAND_H;
      let view = "idle";
      let loop = null;
      let lastHud = { score: 0, best: 0, paused: false, over: false, lives: null };
      let observer = null;
      let resizer = null;
      let ticker = 0;
      let layoutRaf = 0;
      let misses = 0;
      const notify = () => {
        listeners.forEach((fn) => {
          try {
            fn();
          } catch {
          }
        });
      };
      const subscribe = (fn) => {
        listeners.add(fn);
        return () => {
          listeners.delete(fn);
        };
      };
      const isAnchored = () => anchored;
      const isSkinActive = () => anchored || skinPanelVisible;
      function isSampleNode(element) {
        return !!(element && typeof element.closest === "function" && element.closest(SKIN_SAMPLE));
      }
      function pageZoom() {
        try {
          const attr = document.body?.getAttribute("data-dsh-claude-page-zoom");
          if (attr) {
            const parsed = Number.parseFloat(attr);
            if (Number.isFinite(parsed) && parsed > 0) return parsed;
          }
          const raw = document.body ? window.getComputedStyle(document.body).zoom || "" : "";
          const factor = Number.parseFloat(raw);
          if (Number.isFinite(factor) && factor > 0) return factor;
        } catch {
        }
        return 1;
      }
      function clipRectOf(element) {
        let left = 0;
        let top = 0;
        let right = window.innerWidth || 0;
        let bottom = window.innerHeight || 0;
        let node = element ? element.parentElement : null;
        while (node && node !== document.documentElement) {
          try {
            const cs = window.getComputedStyle(node);
            const ox = cs.overflowX || cs.overflow || "";
            const oy = cs.overflowY || cs.overflow || "";
            const clipX = /hidden|clip/.test(ox) || /auto|scroll/.test(ox) && node.scrollWidth > node.clientWidth + 1;
            const clipY = /hidden|clip/.test(oy) || /auto|scroll/.test(oy) && node.scrollHeight > node.clientHeight + 1;
            if (clipX || clipY) {
              const rect = node.getBoundingClientRect();
              if (clipX) {
                left = Math.max(left, rect.left);
                right = Math.min(right, rect.right);
              }
              if (clipY) {
                top = Math.max(top, rect.top);
                bottom = Math.min(bottom, rect.bottom);
              }
            }
          } catch {
          }
          node = node.parentElement;
        }
        return { left, top, right, bottom };
      }
      function applyStyle(element, css) {
        const targetStyle = element.style;
        Object.keys(css).forEach((key) => {
          targetStyle[key] = css[key];
        });
        if (element.tagName === "BUTTON" && !element.style.outlineColor) {
          element.style.outlineColor = RING;
        }
      }
      function surfaceColor(element) {
        let node = element;
        while (node) {
          try {
            const color = window.getComputedStyle(node).backgroundColor;
            if (color && color !== "transparent" && color !== "rgba(0, 0, 0, 0)") return color;
          } catch {
          }
          node = node.parentElement;
        }
        return "var(--dsw-alias-bg-base, #ffffff)";
      }
      function measure(element) {
        const target = element || host;
        if (!target) return null;
        const cells = target.querySelectorAll(SKIN_CELL);
        const rawBox = target.getBoundingClientRect();
        const zoom = pageZoom();
        const boxW = rawBox.width / zoom;
        const boxH = rawBox.height / zoom;
        if (!cells.length || boxW < 60 || boxH < 24) return null;
        const first = cells[0].getBoundingClientRect();
        const cell = (first.width || 10 * zoom) / zoom;
        let gapX = NaN;
        let gapY = NaN;
        try {
          const cs = window.getComputedStyle(target);
          gapX = Number.parseFloat(cs.columnGap);
          gapY = Number.parseFloat(cs.rowGap);
        } catch {
        }
        if (!Number.isFinite(gapX) || !Number.isFinite(gapY)) {
          const scanLimit = Math.min(cells.length, 16);
          for (let i = 1; i < scanLimit; i += 1) {
            const r = cells[i].getBoundingClientRect();
            const dx = (r.left - first.left) / zoom;
            const dy = (r.top - first.top) / zoom;
            if (!Number.isFinite(gapX) && dx > 0.5) gapX = Math.max(0, dx - cell);
            if (!Number.isFinite(gapY) && dy > 0.5) gapY = Math.max(0, dy - cell);
            if (Number.isFinite(gapX) && Number.isFinite(gapY)) break;
          }
        }
        const gx = Number.isFinite(gapX) && gapX >= 0 ? gapX : 3;
        const gy = Number.isFinite(gapY) && gapY >= 0 ? gapY : gx;
        const rows = Math.max(4, Math.round((boxH + gy) / (cell + gy)));
        const colsFromBox = Math.round((boxW + gx) / (cell + gx));
        const cols = Math.max(6, colsFromBox || Math.ceil(cells.length / rows));
        let height = BAND_H;
        try {
          const panel = typeof target.closest === "function" ? target.closest(".dsh-claude-home-panel") || target.closest("[data-dsh-claude-home-panel]") : null;
          if (panel) {
            const panelBox = panel.getBoundingClientRect();
            const span = (panelBox.bottom - rawBox.bottom) / zoom;
            if (span >= BAND_H && span < 96) height = Math.round(span);
          }
        } catch {
          height = BAND_H;
        }
        return { dims: makeDims(cols, rows, cell, gx), box: rawBox, surface: surfaceColor(target), bandH: height };
      }
      function ensureLayer() {
        if (layer && layer.isConnected) return layer;
        layer = document.createElement("div");
        layer.setAttribute("data-just-relax", "overlay");
        applyStyle(layer, {
          position: "absolute",
          left: "0px",
          top: "0px",
          zIndex: "60",
          pointerEvents: "none"
        });
        document.body.appendChild(layer);
        return layer;
      }
      function eggSpot() {
        if (!dims) return { col: 0, row: 0 };
        const col = Math.max(0, Math.min(dims.cols - 1, Math.round(dims.cols * 0.34)));
        const row = Math.max(0, Math.min(dims.rows - 1, Math.floor(dims.rows / 2)));
        return { col, row };
      }
      function positionEgg() {
        if (!egg || !dims) return;
        const spot = eggSpot();
        applyStyle(egg, {
          left: spot.col * dims.step - 5 + "px",
          top: spot.row * dims.step - 5 + "px",
          width: dims.cell + 10 + "px",
          height: dims.cell + 10 + "px",
          fontSize: Math.max(10, dims.cell + 2) + "px"
        });
      }
      function positionTip() {
        if (!tip || !dims || !egg) return;
        const spot = eggSpot();
        const top = spot.row * dims.step;
        applyStyle(tip, {
          left: Math.max(0, Math.min(dims.w - 210, spot.col * dims.step - 84)) + "px",
          top: top > 46 ? top - 46 + "px" : top + dims.cell + 8 + "px"
        });
      }
      function positionChips() {
        if (!chips || !dims) return;
        if (band) {
          applyStyle(band, {
            left: "0px",
            top: dims.h + "px",
            width: dims.w + "px",
            height: bandH + "px",
            background: surface
          });
        }
        applyStyle(chips, {
          left: "0px",
          top: dims.h + Math.max(2, Math.round((bandH - 14) / 2)) + "px",
          width: dims.w + "px"
        });
      }
      function place() {
        if (!host || !layer || !dims) return;
        const zoom = pageZoom();
        const box = host.getBoundingClientRect();
        const clip = clipRectOf(host);
        const layerLeft = (box.left + window.scrollX) / zoom;
        const layerTop = (box.top + window.scrollY) / zoom;
        const clipLeft = (clip.left + window.scrollX) / zoom;
        const clipTop = (clip.top + window.scrollY) / zoom;
        const clipRight = (clip.right + window.scrollX) / zoom;
        const clipBottom = (clip.bottom + window.scrollY) / zoom;
        const layerRight = layerLeft + dims.w;
        const layerBottom = layerTop + dims.h;
        let clipPath = "";
        if (clipTop > layerTop - 80 || clipBottom < layerBottom + bandH + 10 || clipLeft > layerLeft - 20 || clipRight < layerRight + 20) {
          const insetTop = Math.round(clipTop - layerTop);
          const insetRight = Math.round(layerRight - clipRight);
          const insetBottom = Math.round(layerBottom - clipBottom);
          const insetLeft = Math.round(clipLeft - layerLeft);
          clipPath = "inset(" + insetTop + "px " + insetRight + "px " + insetBottom + "px " + insetLeft + "px)";
        }
        applyStyle(layer, {
          left: layerLeft + "px",
          top: layerTop + "px",
          width: dims.w + "px",
          height: dims.h + "px",
          clipPath
        });
        if (canvas) canvas.style.background = surface;
        if (egg) positionEgg();
        if (tip && tip.style.display !== "none") positionTip();
        if (chips) {
          chips.style.width = dims.w + "px";
          positionChips();
        }
      }
      function syncTipCopy() {
        if (!tipTitle || !tipHint) return;
        tipTitle.textContent = tr("egg.title", EN["egg.title"]);
        tipTitle.style.fontStyle = isZhLocale(resolveLocale()) ? "normal" : "italic";
        tipHint.textContent = tr("egg.hint", EN["egg.hint"]);
      }
      function onTipKey(event) {
        if (event.key !== "Enter" || event.metaKey || event.ctrlKey || event.altKey) return;
        if (isEditing(event) || hasBlockingOverlay() || isInteractiveFocus(egg)) return;
        event.preventDefault();
        event.stopPropagation();
        startGame("snake");
      }
      function showTip() {
        if (!tip || !tip.isConnected) {
          tip = document.createElement("div");
          applyStyle(tip, {
            position: "absolute",
            padding: "6px 9px",
            borderRadius: "8px",
            border: BORDER,
            background: "var(--dsw-alias-bg-overlay, #ffffff)",
            boxShadow: "0 8px 22px rgba(0, 0, 0, 0.16)",
            pointerEvents: "none",
            whiteSpace: "nowrap",
            zIndex: "2"
          });
          tipTitle = document.createElement("div");
          applyStyle(tipTitle, {
            fontStyle: isZhLocale(resolveLocale()) ? "normal" : "italic",
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: "13px",
            color: STRONG
          });
          tipHint = document.createElement("div");
          applyStyle(tipHint, { marginTop: "2px", fontSize: "11px", color: LABEL });
          tip.appendChild(tipTitle);
          tip.appendChild(tipHint);
          ensureLayer().appendChild(tip);
        }
        syncTipCopy();
        tip.style.display = "block";
        positionTip();
        if (!tipKeys) {
          tipKeys = true;
          window.addEventListener("keydown", onTipKey, true);
        }
      }
      function hideTip() {
        if (tip) tip.style.display = "none";
        if (tipKeys) {
          tipKeys = false;
          window.removeEventListener("keydown", onTipKey, true);
        }
      }
      function buildIdle() {
        if (!layer || !dims) return;
        clearPlay();
        if (egg && egg.isConnected) return;
        egg = document.createElement("button");
        egg.type = "button";
        const glyph = document.createElement("img");
        glyph.src = EGG_ICON;
        glyph.alt = "";
        glyph.draggable = false;
        const glyphSize = dims.cell;
        applyStyle(glyph, {
          width: glyphSize + "px",
          height: glyphSize + "px",
          objectFit: "contain",
          display: "block",
          pointerEvents: "none"
        });
        glyph.addEventListener("error", () => {
          if (glyph.parentNode) glyph.parentNode.removeChild(glyph);
          if (egg) egg.textContent = EGG_FALLBACK;
        });
        egg.appendChild(glyph);
        egg.setAttribute("aria-label", tr("egg.label", EN["egg.label"]));
        egg.setAttribute("data-window-drag-controls", "");
        applyStyle(egg, {
          position: "absolute",
          padding: "0",
          margin: "0",
          border: "0",
          background: "transparent",
          cursor: "pointer",
          lineHeight: "1",
          pointerEvents: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        });
        egg.addEventListener("mouseenter", showTip);
        egg.addEventListener("mouseleave", hideTip);
        egg.addEventListener("focus", showTip);
        egg.addEventListener("blur", hideTip);
        egg.addEventListener("click", () => startGame("snake"));
        layer.appendChild(egg);
        positionEgg();
      }
      function clearIdle() {
        if (egg && egg.parentNode) egg.parentNode.removeChild(egg);
        egg = null;
        hideTip();
      }
      function ensureChips() {
        if (chips && chips.isConnected) return;
        const targetLayer = ensureLayer();
        band = document.createElement("div");
        band.setAttribute("data-just-relax", "band");
        applyStyle(band, {
          position: "absolute",
          left: "0px",
          display: "block",
          pointerEvents: "none",
          borderRadius: "0 0 4px 4px"
        });
        targetLayer.appendChild(band);
        chips = document.createElement("div");
        chips.setAttribute("data-window-drag-controls", "");
        applyStyle(chips, {
          position: "absolute",
          left: "0px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: "6px",
          pointerEvents: "none",
          fontSize: "10px",
          lineHeight: "14px",
          color: LABEL
        });
        scoreChip = document.createElement("span");
        applyStyle(scoreChip, {
          pointerEvents: "auto",
          padding: "1px 6px",
          borderRadius: "999px",
          background: "color-mix(in srgb, var(--dsw-alias-bg-base, #ffffff) 82%, transparent)",
          whiteSpace: "nowrap"
        });
        scoreChip.textContent = scoreText(tr, lastHud);
        livesChip = document.createElement("span");
        applyStyle(livesChip, {
          pointerEvents: "none",
          color: DANGER,
          fontSize: "10px",
          letterSpacing: "1px",
          lineHeight: "14px",
          whiteSpace: "nowrap",
          display: "none"
        });
        modeChip = document.createElement("button");
        modeChip.type = "button";
        applyStyle(modeChip, {
          border: BORDER,
          background: "color-mix(in srgb, var(--dsw-alias-bg-base, #ffffff) 82%, transparent)",
          borderRadius: "999px",
          padding: "1px 7px",
          cursor: "pointer",
          fontSize: "10px",
          color: LABEL,
          fontFamily: "inherit",
          pointerEvents: "auto",
          whiteSpace: "nowrap"
        });
        modeChip.addEventListener("click", () => startGame(view === "snake" ? "breakout" : "snake"));
        back = document.createElement("button");
        back.type = "button";
        back.textContent = "← " + tr("back", EN.back);
        applyStyle(back, {
          border: "0",
          background: "color-mix(in srgb, var(--dsw-alias-bg-base, #ffffff) 82%, transparent)",
          borderRadius: "999px",
          padding: "1px 7px",
          cursor: "pointer",
          fontSize: "10px",
          color: LABEL,
          fontFamily: "inherit",
          pointerEvents: "auto",
          whiteSpace: "nowrap"
        });
        back.addEventListener("click", exitGame);
        restartChip = document.createElement("button");
        restartChip.type = "button";
        restartChip.textContent = tr("restart", EN.restart);
        applyStyle(restartChip, {
          border: BORDER,
          background: "color-mix(in srgb, var(--dsw-alias-bg-base, #ffffff) 82%, transparent)",
          borderRadius: "999px",
          padding: "1px 7px",
          cursor: "pointer",
          fontSize: "10px",
          color: STRONG,
          fontFamily: "inherit",
          pointerEvents: "auto",
          whiteSpace: "nowrap",
          display: "none"
        });
        restartChip.addEventListener("click", () => {
          if (view !== "idle") startGame(view);
        });
        chips.appendChild(restartChip);
        chips.appendChild(scoreChip);
        chips.appendChild(livesChip);
        chips.appendChild(modeChip);
        chips.appendChild(back);
        targetLayer.appendChild(chips);
        positionChips();
      }
      function ensureStatusOverlay() {
        if (statusOverlay && statusOverlay.isConnected) return;
        const targetLayer = ensureLayer();
        statusOverlay = document.createElement("div");
        statusOverlay.setAttribute("data-just-relax", "status");
        applyStyle(statusOverlay, {
          position: "absolute",
          inset: "0",
          pointerEvents: "none",
          display: "none",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "2px",
          background: "color-mix(in srgb, var(--dsw-alias-bg-base, #ffffff) 74%, transparent)",
          borderRadius: "6px",
          zIndex: "1"
        });
        statusTitle = document.createElement("div");
        applyStyle(statusTitle, { fontSize: "13px", fontWeight: "600", color: STRONG });
        statusHint = document.createElement("div");
        applyStyle(statusHint, { fontSize: "11px", color: LABEL });
        statusOverlay.appendChild(statusTitle);
        statusOverlay.appendChild(statusHint);
        targetLayer.appendChild(statusOverlay);
      }
      function syncChips() {
        if (chips) {
          if (back) back.textContent = "← " + tr("back", EN.back);
          if (modeChip) {
            modeChip.textContent = view === "snake" ? tr("switch.breakout", EN["switch.breakout"]) : tr("switch.snake", EN["switch.snake"]);
          }
          if (scoreChip) {
            scoreChip.textContent = scoreText(tr, lastHud);
            scoreChip.title = view === "snake" ? tr("hint.snake", EN["hint.snake"]) : tr("hint.breakout", EN["hint.breakout"]);
          }
          if (restartChip) {
            restartChip.textContent = tr("restart", EN.restart);
            restartChip.style.display = lastHud.over ? "inline-block" : "none";
          }
          if (livesChip) {
            const left = lastHud.lives;
            const show = typeof left === "number" && left > 0;
            livesChip.textContent = show ? "♥".repeat(left) : "";
            livesChip.style.display = show ? "inline-block" : "none";
          }
        }
        if (statusOverlay && statusTitle && statusHint) {
          if (lastHud.over) {
            statusTitle.textContent = tr("over", EN.over);
            statusHint.textContent = tr("over.hint", EN["over.hint"]);
            statusHint.style.display = "block";
            statusOverlay.style.display = "flex";
          } else if (lastHud.paused) {
            statusTitle.textContent = tr("pause", EN.pause);
            statusHint.textContent = "";
            statusHint.style.display = "none";
            statusOverlay.style.display = "flex";
          } else {
            statusOverlay.style.display = "none";
          }
        }
      }
      function refreshLocale() {
        if (egg) egg.setAttribute("aria-label", tr("egg.label", EN["egg.label"]));
        syncTipCopy();
        syncChips();
      }
      function clearPlay() {
        if (loop) {
          loop.destroy();
          loop = null;
        }
        if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
        canvas = null;
        if (statusOverlay && statusOverlay.parentNode) statusOverlay.parentNode.removeChild(statusOverlay);
        statusOverlay = null;
        statusTitle = null;
        statusHint = null;
        if (chips && chips.parentNode) chips.parentNode.removeChild(chips);
        chips = null;
        if (band && band.parentNode) band.parentNode.removeChild(band);
        band = null;
        back = null;
        scoreChip = null;
        livesChip = null;
        modeChip = null;
        restartChip = null;
        view = "idle";
      }
      function startGame(mode) {
        if (!layer || !dims) return;
        blurControl();
        hideTip();
        clearIdle();
        clearPlay();
        view = mode;
        lastHud = { score: 0, best: readBest(mode), paused: false, over: false, lives: mode === "breakout" ? 3 : null };
        canvas = document.createElement("canvas");
        canvas.setAttribute("data-window-drag-exclude", "");
        applyStyle(canvas, {
          position: "absolute",
          left: "0px",
          top: "0px",
          display: "block",
          borderRadius: "6px",
          background: surface,
          pointerEvents: "auto",
          cursor: "default"
        });
        layer.appendChild(canvas);
        ensureStatusOverlay();
        ensureChips();
        syncChips();
        loop = runLoop(canvas, dims, mode, {
          onHud: (hud) => {
            lastHud = hud;
            syncChips();
          },
          onExit: exitGame,
          onRestart: () => {
            if (view !== "idle") startGame(view);
          }
        });
        if (!loop) {
          clearPlay();
          buildIdle();
        }
      }
      function exitGame() {
        clearPlay();
        buildIdle();
      }
      function detachLayer() {
        clearIdle();
        if (tip && tip.parentNode) tip.parentNode.removeChild(tip);
        tip = null;
        tipTitle = null;
        tipHint = null;
        if (statusOverlay && statusOverlay.parentNode) statusOverlay.parentNode.removeChild(statusOverlay);
        statusOverlay = null;
        statusTitle = null;
        statusHint = null;
        if (chips && chips.parentNode) chips.parentNode.removeChild(chips);
        chips = null;
        if (band && band.parentNode) band.parentNode.removeChild(band);
        band = null;
        if (layer && layer.parentNode) layer.parentNode.removeChild(layer);
        layer = null;
        dims = null;
      }
      function abandon() {
        host = null;
        if (resizer) {
          resizer.disconnect();
          resizer = null;
        }
        if (view !== "idle") clearPlay();
        detachLayer();
        if (anchored) {
          anchored = false;
          notify();
        }
      }
      function onScreen(element) {
        if (!element || !element.isConnected || isSampleNode(element)) return false;
        try {
          const cs = window.getComputedStyle(element);
          if (cs.display === "none" || cs.visibility === "hidden" || cs.opacity === "0") return false;
        } catch {
        }
        const box = element.getBoundingClientRect();
        if (box.width <= 60 || box.height <= 20) return false;
        const clip = clipRectOf(element);
        const visW = Math.min(box.right, clip.right) - Math.max(box.left, clip.left);
        const visH = Math.min(box.bottom, clip.bottom) - Math.max(box.top, clip.top);
        return visW > 40 && visH > 16;
      }
      function findVisible(selector) {
        try {
          const nodes = document.querySelectorAll(selector);
          for (let i = 0; i < nodes.length; i += 1) {
            if (onScreen(nodes[i])) return nodes[i];
          }
        } catch {
          return null;
        }
        return null;
      }
      function missOnce() {
        misses += 1;
        if (misses < 3) return;
        misses = 0;
        abandon();
      }
      let scheduleRelayout = () => {
      };
      function sync() {
        if (!started) return;
        const panelNow = !!findVisible(SKIN_PANEL);
        if (panelNow !== skinPanelVisible) {
          skinPanelVisible = panelNow;
          notify();
        }
        const next = findVisible(SKIN_HEAT);
        if (!next) {
          missOnce();
          return;
        }
        const measured = measure(next);
        if (!measured) {
          missOnce();
          return;
        }
        misses = 0;
        if (next !== host) {
          host = next;
          if (resizer) resizer.disconnect();
          if (typeof ResizeObserver === "function") {
            resizer = new ResizeObserver(() => scheduleRelayout());
            resizer.observe(host);
          }
        }
        const shape = measured.dims;
        const reshaped = !!dims && (Math.abs(shape.cell - dims.cell) > 0.5 || shape.cols !== dims.cols || shape.rows !== dims.rows);
        dims = shape;
        surface = measured.surface;
        bandH = measured.bandH || BAND_H;
        ensureLayer();
        place();
        if (!anchored) {
          anchored = true;
          notify();
        }
        if (view === "idle") buildIdle();
        else if (reshaped) startGame(view);
      }
      function isOwnMutation(records) {
        if (!layer || !Array.isArray(records) || !records.length) return false;
        for (let i = 0; i < records.length; i += 1) {
          const record = records[i];
          if (layer.contains(record.target)) continue;
          if (record.target === document.body) {
            let ownOnly = true;
            for (let j = 0; j < record.addedNodes.length; j += 1) {
              if (record.addedNodes[j] !== layer) {
                ownOnly = false;
                break;
              }
            }
            for (let j = 0; ownOnly && j < record.removedNodes.length; j += 1) {
              if (record.removedNodes[j] !== layer) {
                ownOnly = false;
                break;
              }
            }
            if (ownOnly) continue;
          }
          return false;
        }
        return true;
      }
      function start() {
        if (started) return () => {
        };
        if (typeof document === "undefined" || !document.body) return () => {
        };
        started = true;
        const runSync = () => {
          layoutRaf = 0;
          try {
            sync();
          } catch {
          }
        };
        scheduleRelayout = () => {
          if (!started || layoutRaf) return;
          if (typeof window.requestAnimationFrame === "function") {
            layoutRaf = window.requestAnimationFrame(runSync);
          } else {
            runSync();
          }
        };
        const onMutation = (records) => {
          if (isOwnMutation(records)) return;
          scheduleRelayout();
        };
        runSync();
        if (typeof MutationObserver === "function") {
          observer = new MutationObserver(onMutation);
          observer.observe(document.body, { childList: true, subtree: true });
        }
        window.addEventListener("resize", scheduleRelayout);
        document.addEventListener("scroll", scheduleRelayout, true);
        ticker = window.setInterval(scheduleRelayout, 600);
        return () => {
          started = false;
          if (layoutRaf && typeof window.cancelAnimationFrame === "function") {
            window.cancelAnimationFrame(layoutRaf);
          }
          layoutRaf = 0;
          window.clearInterval(ticker);
          window.removeEventListener("resize", scheduleRelayout);
          document.removeEventListener("scroll", scheduleRelayout, true);
          if (observer) observer.disconnect();
          if (resizer) resizer.disconnect();
          observer = null;
          resizer = null;
          host = null;
          clearPlay();
          detachLayer();
          anchored = false;
          skinPanelVisible = false;
        };
      }
      return {
        start,
        subscribe,
        isAnchored,
        isSkinActive,
        refreshLocale,
        hasSkin() {
          return !!findVisible(SKIN_PANEL) || !!findVisible(SKIN_HEAT);
        }
      };
    }

    // src/client/index.ts
    var inject = ["slots", "locale"];
    function apply(ctx) {
      ctx.effect(
        () => ctx.locale.register("just-relax", { en: EN, zh: ZH }),
        "just-relax: dictionaries"
      );
      let translate = null;
      try {
        translate = ctx.locale.bind("just-relax");
      } catch {
        translate = null;
      }
      const getLocale = () => {
        try {
          const snap = ctx.locale && typeof ctx.locale.getLocale === "function" ? ctx.locale.getLocale() : ctx.locale && typeof ctx.locale.getSnapshot === "function" ? ctx.locale.getSnapshot() : null;
          if (snap && typeof snap.active === "string" && snap.active) return snap.active;
        } catch {
        }
        return browserLocale();
      };
      const tr = (key, fallback) => {
        if (translate) {
          try {
            const value = translate(key);
            if (typeof value === "string" && value.length > 0 && value !== key) return value;
          } catch {
          }
        }
        const local = (isZhLocale(getLocale()) ? ZH : EN)[key];
        return local || fallback;
      };
      const skin = createSkinEgg(tr, getLocale);
      ctx.effect(() => skin.start(), "just-relax: skin overlay");
      const subscribeLocale = ctx.locale && typeof ctx.locale.subscribe === "function" ? ctx.locale.subscribe.bind(ctx.locale) : null;
      if (subscribeLocale) {
        ctx.effect(() => subscribeLocale(() => skin.refreshLocale()), "just-relax: locale sync");
      }
      const Bound = (slotProps) => React2.createElement(JustRelax, { ...slotProps, tr, skin, getLocale });
      ctx.slots.inject(
        "conversation.input.dock",
        () => ctx.slots.register(
          { name: "conversation.input.dock", id: "just-relax", order: 45, locale: "just-relax" },
          Bound
        )
      );
    }
    const out = module.exports;
    return out && out.__esModule && out.default ? out.default : out;
  },
});
