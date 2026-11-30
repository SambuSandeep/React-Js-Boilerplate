import { http, HttpResponse } from 'msw';
import { mockUsers } from '../data/users';

export const userHandlers = [
  http.get('/api/users', () => {
    return HttpResponse.json({
      success: true,
      data: mockUsers,
    });
  }),

  http.get('/api/users/:id', ({ params }) => {
    const user = mockUsers.find((user) => user.id === params.id);

    if (!user) {
      return HttpResponse.json(
        {
          message: 'User not found',
        },
        { status: 404 },
      );
    }

    return HttpResponse.json({
      success: true,
      data: user,
    });
  }),

  http.post('/api/users', async ({ request }) => {
    const body = await request.json();

    return HttpResponse.json(
      {
        success: true,
        data: body,
      },
      { status: 201 },
    );
  }),
];
