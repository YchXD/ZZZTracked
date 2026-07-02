import { NextRequest, NextResponse } from "next/server";

async function pushWidget(userId: any, data: { username_account: any; level_account: any; uid_account: any; personal_title_account: any; daysactive_account: any; achievements_account: any; agentscount_account: any; reputation_account: any; battery_account: any; bangboocount_account: any; }) {
    const { username_account, level_account, uid_account, personal_title_account, daysactive_account, achievements_account,
        agentscount_account, reputation_account, battery_account, bangboocount_account } = data;

    const dynamic = [
        { type: 1, name: 'username_account', value: username_account },
        { type: 1, name: 'level_account', value: level_account },
        { type: 1, name: 'uid_account', value: uid_account },
        { type: 1, name: 'personal_title_account', value: personal_title_account },
        { type: 1, name: 'daysactive_account', value: daysactive_account },
        { type: 1, name: 'achievements_account', value: achievements_account },
        { type: 1, name: 'agentscount_account', value: agentscount_account },
        { type: 1, name: 'reputation_account', value: reputation_account },
        { type: 1, name: 'battery_account', value: battery_account },
        { type: 1, name: 'bangboocount_account', value: bangboocount_account },
    ];

    const res = await fetch(
        `https://discord.com/api/v9/applications/${process.env.APP_ID}/users/${userId}/identities/0/profile`,
        {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bot ${process.env.TOKEN}`,
                'User-Agent': 'DiscordBot (https://github.com/discord/discord-api-docs, 1.0.0)',
            },
            body: JSON.stringify({ data: { dynamic } }),
        }
    );
    if (!res.ok) throw new Error(`Widget failed to update ${res.status}: ${await res.text()}`);
}

async function initWidget(userId: any) {
    const dynamic = [
        { type: 1, name: 'username_account', value: '' },
        { type: 1, name: 'level_account', value: '' },
        { type: 1, name: 'recentagent_account', value: '' },
        { type: 1, name: 'uid_account', value: '' },
        { type: 1, name: 'personal_title_account', value: '' },
        { type: 1, name: 'daysactive_account', value: '' },
        { type: 1, name: 'achievements_account', value: '' },
        { type: 1, name: 'agentscount_account', value: '' },
        { type: 1, name: 'reputation_account', value: '' },
        { type: 1, name: 'battery_account', value: '' },
        { type: 1, name: 'bangboocount_account', value: '' },
    ];
    const res = await fetch(
        `https://discord.com/api/v9/applications/${process.env.APP_ID}/users/${userId}/identities/0/profile`,
        {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bot ${process.env.TOKEN}`,
                'User-Agent': 'DiscordBot (https://github.com/discord/discord-api-docs, 1.0.0)',
            },
            body: JSON.stringify({ data: { dynamic } }),
        }
    );
    if (!res.ok) throw new Error(`Widget init failed ${res.status}: ${await res.text()}`);
}

const base_profile = `https://sg-act-public-api.hoyolab.com/game_record/card/wapi/getGameRecordCard?uid=${[process.env.HOYOLAB_ID]}`
const game_detail = `https://sg-act-public-api.hoyolab.com/event/game_record_zzz/api/zzz/index?server=prod_gf_jp&role_id=${process.env.ZZZ_ID}`
const battery_count = `https://sg-act-public-api.hoyolab.com/event/game_record_zzz/api/zzz/note?server=prod_gf_jp&role_id=${process.env.ZZZ_ID}`

const headers = {
    'Cookie': `${process.env.COOKIE_HOYOLAB}`
}

async function fetchall() {
    const profile = await fetch(base_profile, {
        headers
    });
    const resprofile = await profile.json()
    const profiledata = resprofile.data.list[0];

    const gamedetail = await fetch(game_detail, {
        headers
    })
    const resgamedetail = await gamedetail.json()
    const gamedetaildata = resgamedetail.data;

    const batterystatus = await fetch(battery_count, {
        headers
    })
    const resbatterystatus = await batterystatus.json()
    const batterydata = resbatterystatus.data.energy

    const username_account = `${profiledata.nickname} (${profiledata.region_name})` || 'No info';
    const profile_account = profiledata.logo
    const level_account = `Level ${profiledata.level}` || 'No info'
    const uid_account = `UID:${profiledata.game_role_id}` || 'No info'
    const personal_title_account = `"${gamedetaildata.game_data_show.personal_title}"` || 'No info';

    const dataobj = Object.fromEntries(profiledata.data.map((obj: { name: any; }) => [obj.name, obj]));
    const daysactive_account = `${dataobj['Days Active'].value} Days` || 'No info';
    const achievements_account = dataobj['No. of Achievements Earned'].value || 'No info';
    const agentscount_account = dataobj['Agents Recruited'].value || 'No info';
    const reputation_account = gamedetaildata.stats.world_level_name || 'No info';
    const battery_account = `${batterydata.progress.current} / ${batterydata.progress.max}` || 'No info'
    const bangboocount_account = dataobj['Bangboo Obtained'].value || 'No info';

    return { username_account, level_account, uid_account, personal_title_account, daysactive_account, achievements_account, agentscount_account, reputation_account, battery_account, bangboocount_account }
}

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams
    const auth = searchParams.get('auth')
    const init = searchParams.get('init')

    if (!auth) {
        return NextResponse.json({ error: 'Auth is required' }, { status: 400 });
    }
    if (auth != process.env.AUTH) {
        return NextResponse.json({ error: 'Not Authorized' }, { status: 400 });
    }
    if (Boolean(init) === true) {
        const status = await initWidget(process.env.DISCORD_USER_ID);
        return NextResponse.json({
            message: 'Successfully Initialized Widgets'
        }, { status: 200 })
    } else {
        const datas = await fetchall()
        const status = await pushWidget(process.env.DISCORD_USER_ID, datas)
        return NextResponse.json({
            message: 'Successfully Updated status'
        }, { status: 200 })
    }
}