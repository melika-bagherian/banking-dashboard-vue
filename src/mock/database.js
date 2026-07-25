export const users = [
  {
    id: 1,
    phoneNumber: '09123456789',
    password: 'Test123456',

    firstName: 'ملیکا',
    lastName: 'باقریان',

    hasAccount: true,

    account: {
      accountId: 'ACC-100001',

      balance: 25750000,

      cardNumber: '6037991234567890',

      shebaNumber: 'IR820540102680020817909002',

      postalCode: '1111111111',

      address: 'مشهد',

      nationalCardImage: null,

      upcomingInstalment: {
        amount: 1500000,
        dueDate: '2025-08-15',
      },
      score: {
        amount: 820,
        paymentPeriod: 12,
      },
    },

    transactions: [
      {
        id: 1,
        title: 'Salary',
        type: 'deposit',
        amount: 12000000,
        date: '2025-07-01',
      },
      {
        id: 2,
        title: 'Netflix',
        type: 'withdraw',
        amount: 450000,
        date: '2025-07-03',
      },
      {
        id: 3,
        title: 'Transfer',
        type: 'deposit',
        amount: 3000000,
        date: '2025-07-05',
      },
    ],
  },

  {
    id: 2,
    phoneNumber: '09123456789',
    password: '123456',

    firstName: 'سارا',
    lastName: 'احدی',

    hasAccount: false,

    account: null,

    transactions: [],
  },
]
