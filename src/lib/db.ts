import KeyvSqlite from '@keyv/sqlite';
import Keyv from 'keyv';

export interface UserConfig {
    osuId?: number;
}

export interface GuildConfig {
    prefix?: string;
}

const store = new KeyvSqlite('sqlite://database.sqlite');

const users = new Keyv<UserConfig>({ store, namespace: 'users' });
const guilds = new Keyv<GuildConfig>({ store, namespace: 'guilds' });

export async function getPrefix(guildId: string) {
    const config = await guilds.get(guildId);
    return config?.prefix
}

export { guilds, users };
