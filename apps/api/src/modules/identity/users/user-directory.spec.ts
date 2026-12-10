import {
  InMemoryIdentityStore,
  InMemoryUsersRepository,
} from '../../../../test/support/identity-fakes.js';
import { UserDirectory } from './user-directory.js';

describe('UserDirectory', () => {
  it('trả tóm tắt an toàn (id, tên hiển thị, email), không có hash mật khẩu hay trạng thái nội bộ', async () => {
    const store = new InMemoryIdentityStore();
    const user = store.seedUser({
      email: 'Member@Example.test',
      passwordHash: 'hash',
      displayName: 'An',
    });
    const directory = new UserDirectory(new InMemoryUsersRepository(store));

    const summaries = await directory.getSummaries([user.id, 'missing-id']);
    expect(summaries).toEqual(
      new Map([
        [
          user.id,
          { id: user.id, displayName: 'An', email: 'Member@Example.test' },
        ],
      ]),
    );
  });
});
