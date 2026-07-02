
# ZZZTracked

Self hosted website for refreshing Discord Widgets via cron-job about ZZZ Account Stats

<img src='public/picture.png'/>

## Important stuff

 - [Widgets tutorial](https://chloecinders.com/blog/discord-widgets#how-to-make-discord-widgets)
 - [Discord Previews](https://discord.gg/discord-603970300668805120)

## Installation


```bash
  git clone https://github.com/YchXD/ZZZTracked.git
  cd ZZZTracked
  npm install
  npm run dev
```
Then goto http://localhost:3000 and dont forget to add your own .env file
## Environment Variables

To run this project, you will need to add the following environment variables to your .env file

`TOKEN` The bot token of said widgets

`APP_ID` The app id of said widgets

`DISCORD_USER_ID` Your discord user id that owns the widgets

`COOKIE_HOYOLAB` Your Hoyolab Cookies

`ZZZ_ID` Your ZZZ Account UID

`HOYOLAB_ID` Your Hoyolab Account ID

`AUTH` Your authorization string for the api route

## API Reference

#### For refreshing the stats and initializing the widgets

```http
  GET /api/refresh?auth=your-auth-here&init=true (for first time use)
```

```http
  GET /api/refresh?auth=your-auth-here
```

| Parameter | Type     | Description                |
| :-------- | :------- | :------------------------- |
| `auth` | `string` | **Required**. For spam prevention |
| `init` | `boolean` |  This is for first time use  |

## Widget configuration

If you want it to be the same, use the `widget-config.json` and use Discord Widget Configurator Chrome extension


## Website Preview

https://zzztracked.vercel.app/

## Shoutout to

- [@YchXD](https://www.github.com/YchXD)
- [@chloecinders](https://github.com/chloecinders) , For the tutorial
- [@BillMoney123](https://github.com/BillMoney123) , For Overwidget, i just use the pushWidget() and initWidget() from here