# QazynaDelivery

Telegram-бот и Telegram Mini App для доставки продуктов.

## Запуск

Требуется Python 3.11.

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Заполните .env: BOT_TOKEN, ADMIN_ID, WEBAPP_URL и остальные настройки.
python main.py
```

Бот использует aiogram, HTTP API — aiohttp, хранилище — SQLite.
Mini App находится в `static/`. Основная точка входа — `main.py`.

Локальная база, токены, логи и архивы не включены. При первом запуске база создаётся через `init_db()`; каталог из локальной базы нужно перенести отдельно.

Для Amvera включён `amvera.yml`. Сейчас SQLite использует относительный путь `qazyna_.db`; перед развёртыванием настройте хранение базы в постоянном каталоге `/data`.
