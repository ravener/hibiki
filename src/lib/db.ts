import KeyvSqlite from '@keyv/sqlite';
import Keyv from 'keyv';

function createNamespace<T>(namespace: string) {
    return new Keyv<T>({
        store: new KeyvSqlite({
            uri: 'sqlite://database.sqlite',
            wal: true,
            busyTimeout: 10_000,
        }),
        namespace,
    });
}

export interface UserConfig {
    osuId?: number;
}

export interface GuildConfig {
    prefix?: string;
}

const users = createNamespace<UserConfig>('users');
const guilds = createNamespace<GuildConfig>('guilds');

export async function getPrefix(guildId: string) {
    const config = await guilds.get(guildId);
    return config?.prefix
}

export { guilds, users };
