import { world } from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";

const TITLE = "§bPUSH Virtual PC §7— Windows 7 style";

function desktop(player) {
  new ActionFormData()
    .title(TITLE)
    .body("§fДобро пожаловать! Компьютер запущен.\\n\\n§7Выбери приложение:")
    .button("🪟 Пуск")
    .button("🌐 Браузер")
    .button("📁 Проводник")
    .button("📝 Блокнот")
    .button("🧮 Калькулятор")
    .button("⚙ Сведения о системе")
    .button("⏻ Выключить")
    .show(player).then(r => {
      if (r.canceled) return;
      [startMenu, browser, explorer, notepad, calculator, systemInfo, shutdown][r.selection](player);
    }).catch(() => {});
}

function startMenu(player) {
  new ActionFormData().title("Пуск").body("§fPUSH Virtual PC\\n§7Программы")
    .button("🌐 Браузер").button("📁 Проводник").button("📝 Блокнот")
    .button("🧮 Калькулятор").button("⚙ Система").button("↩ Рабочий стол")
    .show(player).then(r => {
      if (r.canceled) return;
      [browser, explorer, notepad, calculator, systemInfo, desktop][r.selection](player);
    }).catch(() => {});
}

function browser(player) {
  new ModalFormData().title("PUSH Browser")
    .textField("Адрес или название страницы", "home / help / about / games", "home")
    .show(player).then(r => {
      if (r.canceled) return;
      const key = String(r.formValues?.[0] ?? "home").trim().toLowerCase();
      const pages = {
        home: "§bДомашняя страница\\n\\n§fДобро пожаловать в PUSH Browser!",
        help: "§bСправка\\n\\n§fВведи home, about или games.",
        about: "§bО программе\\n\\n§fPUSH Browser 1.0 — демонстрационный браузер.",
        games: "§bИгры\\n\\n§fКаталог мини-игр появится позже."
      };
      const body = pages[key] ?? ("§bПоиск\\n\\n§fЗапрос: §e" + key + "\\n§7Это демонстрационный поиск, не настоящий интернет.");
      new ActionFormData().title("🌐 PUSH Browser").body(body)
        .button("↻ Домашняя").button("↩ Рабочий стол")
        .show(player).then(x => {
          if (x.canceled) return;
          if (x.selection === 0) browser(player); else desktop(player);
        }).catch(() => {});
    }).catch(() => {});
}

function explorer(player) {
  new ActionFormData().title("📁 Проводник")
    .body("§fЭтот компьютер\\n\\n§7📂 Документы\\n📂 Загрузки\\n📂 Изображения\\n💾 Локальный диск (C:)\\n\\n§8Это виртуальные папки. Файлы телефона недоступны.")
    .button("Документы").button("Загрузки").button("Изображения")
    .button("Локальный диск (C:)").button("Рабочий стол")
    .show(player).then(r => {
      if (r.canceled) return;
      if (r.selection === 4) desktop(player);
      else new ActionFormData().title("Папка").body("§7Папка пока пустая.").button("Назад").button("Рабочий стол")
        .show(player).then(x => { if (x.selection === 1) desktop(player); else explorer(player); }).catch(() => {});
    }).catch(() => {});
}

function notepad(player) {
  new ModalFormData().title("📝 Блокнот").textField("Текст заметки", "Напиши что-нибудь...")
    .show(player).then(r => {
      if (r.canceled) return;
      const note = String(r.formValues?.[0] ?? "");
      new ActionFormData().title("Блокнот").body("§fЗаметка:\\n§7" + (note || "(пусто)"))
        .button("Закрыть").button("Рабочий стол")
        .show(player).then(x => { if (x.selection === 1) desktop(player); }).catch(() => {});
    }).catch(() => {});
}

function calculator(player) {
  new ModalFormData().title("🧮 Калькулятор")
    .textField("Первое число", "12").textField("Операция (+, -, *, /)", "+")
    .textField("Второе число", "4").show(player).then(r => {
      if (r.canceled) return;
      const a = Number(r.formValues?.[0]), op = String(r.formValues?.[1] ?? "+").trim();
      const b = Number(r.formValues?.[2]);
      let result = "Некорректные данные";
      if (Number.isFinite(a) && Number.isFinite(b)) {
        if (op === "+") result = String(a + b);
        else if (op === "-") result = String(a - b);
        else if (op === "*") result = String(a * b);
        else if (op === "/" && b !== 0) result = String(a / b);
        else if (op === "/" && b === 0) result = "На ноль делить нельзя";
      }
      new ActionFormData().title("Результат").body("§f" + result)
        .button("Ещё раз").button("Рабочий стол")
        .show(player).then(x => { if (x.selection === 0) calculator(player); else desktop(player); }).catch(() => {});
    }).catch(() => {});
}

function systemInfo(player) {
  new ActionFormData().title("⚙ Сведения о системе")
    .body("§bPUSH Virtual PC\\n§fВерсия: §71.0.0 prototype\\n§fПлатформа: §7Minecraft Bedrock\\n§fСтиль: §7Windows 7-inspired\\n\\n§8Это игровой симулятор, а не настоящая Windows.")
    .button("Рабочий стол").show(player).then(() => desktop(player)).catch(() => {});
}

function shutdown(player) {
  player.sendMessage("§7PUSH Virtual PC выключен. Для запуска снова: §f/scriptevent pushpc:open");
}

world.afterEvents.scriptEventReceive.subscribe(event => {
  if (event.id !== "pushpc:open") return;
  const player = event.sourceEntity;
  if (player?.typeId === "minecraft:player") desktop(player);
});

world.afterEvents.playerSpawn.subscribe(event => {
  if (event.initialSpawn) {
    event.player.sendMessage("§bPUSH Virtual PC §7готов. Открой его командой §f/scriptevent pushpc:open");
  }
});
