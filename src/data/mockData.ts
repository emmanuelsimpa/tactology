import { faker } from '@faker-js/faker';
import { Publication, PublicationTag, Room, Shift, ShiftColor, TeamMember } from '../types';

faker.seed(2026);

const SHIFT_COLORS: ShiftColor[] = ['blue', 'orange', 'green', 'red'];
const SHIFT_STATUS: Shift['status'][] = ['Available', 'Busy', 'Off'];
const TAG_COLORS: PublicationTag['color'][] = ['blue', 'pink', 'green', 'orange'];
const DATE_POOL = ['2024-01-18', '2024-01-19', '2024-01-20'];
const TIME_SLOTS = [
  {
    startTime: '08:00',
    splitTime: '10:00',
    endTime: '12:00',
    service: 'Morning 08:00-12:00',
  },
  {
    startTime: '12:00',
    splitTime: '14:00',
    endTime: '16:00',
    service: 'Afternoon 12:00-16:00',
  },
  {
    startTime: '16:00',
    splitTime: '18:00',
    endTime: '20:00',
    service: 'Evening 16:00-20:00',
  },
];

export const TEAM_MEMBERS: TeamMember[] = Array.from({ length: 8 }, (_, index) => ({
  id: `tm${index + 1}`,
  name: `${faker.person.firstName()} ${faker.person.lastName().charAt(0).toLowerCase()}.`,
  avatarUrl: faker.image.avatar(),
}));

export const ROOMS: Room[] = ['Room1', 'Room2', 'Room3'].map((name, index) => ({
  id: `r${index + 1}`,
  name,
}));

function pickMembers(min = 1, max = 3): TeamMember[] {
  const count = faker.number.int({ min, max });
  return faker.helpers.arrayElements(TEAM_MEMBERS, count);
}

function createShift(id: string, date: string, room: string, slotIndex: number): Shift {
  const slot = TIME_SLOTS[slotIndex % TIME_SLOTS.length];
  const team = pickMembers();
  const color = faker.helpers.arrayElement(SHIFT_COLORS);

  return {
    id,
    name: `${faker.helpers.arrayElement(['Morning', 'Afternoon', 'Evening'])} Shift`,
    startTime: slot.startTime,
    endTime: slot.endTime,
    date,
    room,
    color,
    team,
    teamShifts: [
      {
        id: `${id}-ts1`,
        members: pickMembers(1, 2),
        startTime: slot.startTime,
        endTime: slot.splitTime,
        color,
      },
      {
        id: `${id}-ts2`,
        members: pickMembers(1, 2),
        startTime: slot.splitTime,
        endTime: slot.endTime,
        color: faker.helpers.arrayElement(SHIFT_COLORS),
      },
    ],
    description: faker.lorem.sentence(),
    service: slot.service,
    status: faker.helpers.arrayElement(SHIFT_STATUS),
    notes: Array.from({ length: faker.number.int({ min: 0, max: 3 }) }, (_, noteIndex) => ({
      id: `${id}-n${noteIndex + 1}`,
      author: faker.helpers.arrayElement(team),
      text: faker.lorem.sentence(),
      createdAt: faker.date.recent({ days: 3 }).toISOString(),
    })),
  };
}

const seededShift = createShift('s1', '2024-01-18', 'Room1', 0);

export const SHIFTS: Shift[] = [
  seededShift,
  ...Array.from({ length: 9 }, (_, index) => {
    const date = faker.helpers.arrayElement(DATE_POOL);
    const room = faker.helpers.arrayElement(ROOMS).name;
    return createShift(`s${index + 2}`, date, room, index + 1);
  }),
];

function createPublication(index: number): Publication {
  const author = faker.helpers.arrayElement(TEAM_MEMBERS);

  return {
    id: `p${index + 1}`,
    title: faker.company.catchPhrase(),
    description: faker.lorem.sentences({ min: 2, max: 3 }),
    imageUrl: `https://picsum.photos/seed/tactology-${index + 1}/900/600`,
    tags: Array.from({ length: 2 }, (_, tagIndex) => ({
      id: `p${index + 1}-t${tagIndex + 1}`,
      label: faker.helpers.arrayElement(['AI', 'Clinical', 'Research', 'Healthcare', 'Digital']),
      color: faker.helpers.arrayElement(TAG_COLORS),
    })),
    author: {
      id: author.id,
      name: author.name,
      avatarUrl: author.avatarUrl,
    },
    publishedAt: faker.date.recent({ days: 120 }).toISOString(),
    readTimeMinutes: faker.number.int({ min: 2, max: 10 }),
  };
}

export const PUBLICATIONS: Publication[] = Array.from({ length: 8 }, (_, index) =>
  createPublication(index),
);
