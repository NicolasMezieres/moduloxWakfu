import { first, five, four, second, third } from './dungeon';

export function getModuloxDuJour() {
  const targetDate = new Date();
  new Intl.DateTimeFormat()
  const listDungeonByLevel = [first, second, third, four, five];

  const referenceDate = new Date('2027-01-01T00:00:00');

  const diferenceDay = Math.floor(
    (Number(targetDate) - Number(referenceDate)) / (1000 * 60 * 60 * 24),
  );
  const resultat: string[] = [];
  listDungeonByLevel.forEach((listDungeon) => {
    const size = listDungeon.length;
    let index = diferenceDay % size;
    if (index < 0) {
      index += size;
    }
    resultat.push(listDungeon[index]);
  });

  return resultat;
}
