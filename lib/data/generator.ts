import { User, Transaction } from "@/lib/types";
import { generateUUID, getRandomInt, getRandomItem } from "@/lib/utils";

// Seed data for names
const firstNames = [
  "Alice", "Bob", "Charlie", "Diana", "Eve", "Frank", "Grace", "Henry",
  "Ivy", "Jack", "Kate", "Liam", "Maya", "Noah", "Olivia", "Peter",
  "Quinn", "Ruby", "Sam", "Tara", "Uma", "Victor", "Wendy", "Xavier",
  "Yara", "Zack", "Aria", "Ben", "Chloe", "Dan", "Emma", "Felix",
  "Gina", "Hugo", "Iris", "Jake", "Lily", "Max", "Nina", "Oscar",
  "Piper", "Quincy", "Rose", "Seth", "Tina", "Umar", "Vera", "Will",
  "Xena", "York", "Zara", "Adam", "Beth", "Carl", "Dora", "Eric",
  "Faye", "Gary", "Hannah", "Ian", "Jade", "Kyle", "Lena", "Mark",
  "Nora", "Owen", "Paige", "Quint", "Rita", "Sean", "Tess", "Ulysses",
  "Val", "Wade", "Xyla", "Yvette", "Zane", "Amy", "Brad", "Clara",
  "Drew", "Ella", "Fred", "Gwen", "Hank", "Ida", "Joel", "Kim",
  "Luke", "Mia", "Neil", "Opal", "Paul", "Queen", "Reed", "Sara",
  "Todd", "Unity", "Vince", "Willa", "Xander", "Yasmin", "Zeke",
  "Anna", "Blake", "Casey", "Dean", "Ellie", "Flynn", "Gia", "Hal",
  "Imogen", "Jace", "Kara", "Leo", "Mona", "Nathan", "Olive", "Parker",
  "Quinn", "Remy", "Sky", "Ty", "Ursula", "Violet", "Wayne", "Xara",
  "Yuki", "Zara", "Ava", "Brock", "Cara", "Drake", "Eva", "Ford",
  "Gigi", "Heath", "Isla", "Jax", "Kira", "Lars", "Mira", "Nate",
  "Orla", "Phoenix", "Quinlan", "Rae", "Sage", "Theo", "Una", "Vega",
  "Wyatt", "Xia", "Yale", "Zoe", "Ash", "Brynn", "Cole", "Dani",
  "Ellis", "Finn", "Grey", "Harper", "Indigo", "Jude", "Kit", "Lane",
  "Morgan", "Nico", "Oakley", "Pax", "Quinn", "River", "Sasha", "Taylor",
  "Atlas", "Bay", "Cedar", "Dakota", "Echo", "Frost", "Granite", "Harbor",
  "Ivory", "Jasper", "Kale", "Lark", "Maple", "Navy", "Onyx", "Pine",
  "Quartz", "Rain", "Storm", "Terra", "Urban", "Vale", "Wren", "Azure"
];

const lastNames = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller",
  "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez",
  "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
  "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark",
  "Ramirez", "Lewis", "Robinson", "Walker", "Young", "Allen", "King",
  "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores", "Green",
  "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell",
  "Carter", "Roberts", "Gomez", "Phillips", "Evans", "Turner", "Diaz",
  "Parker", "Cruz", "Edwards", "Collins", "Reyes", "Stewart", "Morris",
  "Morales", "Murphy", "Cook", "Rogers", "Gutierrez", "Ortiz", "Morgan",
  "Cooper", "Peterson", "Bailey", "Reed", "Kelly", "Howard", "Ramos",
  "Kim", "Cox", "Ward", "Richardson", "Watson", "Brooks", "Chavez",
  "Wood", "James", "Bennett", "Gray", "Mendoza", "Ruiz", "Hughes",
  "Price", "Alvarez", "Castillo", "Sanders", "Patel", "Myers", "Long",
  "Ross", "Foster", "Jimenez", "Powell", "Jenkins", "Perry", "Russell",
  "Sullivan", "Bell", "Coleman", "Butler", "Henderson", "Barnes", "Gonzales",
  "Fisher", "Vasquez", "Simmons", "Romero", "Jordan", "Patterson", "Alexander",
  "Hamilton", "Graham", "Reynolds", "Griffin", "Wallace", "Moreno", "West",
  "Cole", "Hayes", "Bryant", "Herrera", "Gibson", "Ellis", "Tran",
  "Medina", "Aguilar", "Stevens", "Murray", "Ford", "Castro", "Marshall",
  "Owens", "Harrison", "Fernandez", "McDonald", "Woods", "Washington",
  "Kennedy", "Wells", "Vargas", "Henry", "Chen", "Freeman", "Webb",
  "Tucker", "Guzman", "Burns", "Crawford", "Olson", "Simpson", "Porter",
  "Hunter", "Gordon", "Mendez", "Silva", "Shaw", "Snyder", "Mason",
  "Dixon", "Munoz", "Hunt", "Hicks", "Holmes", "Palmer", "Wagner",
  "Black", "Robertson", "Boyd", "Rose", "Stone", "Salazar", "Fox"
];

export function generateUsers(count: number): User[] {
  const users: User[] = [];
  const usedNames = new Set<string>();

  for (let i = 0; i < count; i++) {
    let name: string;
    do {
      const firstName = getRandomItem(firstNames);
      const lastName = getRandomItem(lastNames);
      name = `${firstName} ${lastName}`;
    } while (usedNames.has(name));

    usedNames.add(name);

    const email = name.toLowerCase().replace(" ", ".") + "@potato.market";
    const id = generateUUID();

    // Create dates within the last 60 days
    const daysAgo = getRandomInt(0, 60);
    const createdAt = new Date();
    createdAt.setDate(createdAt.getDate() - daysAgo);

    users.push({
      id,
      name,
      email,
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${id}`,
      createdAt,
    });
  }

  return users;
}

export function generateTransactions(users: User[]): Transaction[] {
  const transactions: Transaction[] = [];
  const balances = new Map<string, number>();

  // Initialize all users with 10 potatoes
  users.forEach((user) => {
    balances.set(user.id, 10);
  });

  let totalPotatoes = users.length * 10; // 200 * 10 = 2000
  const targetPotatoes = 3000;
  const targetTransactions = 1000;

  // Current timestamp
  const now = new Date();
  const thirtyDaysAgo = new Date(now);
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  // Calculate how many potatoes we need to create to reach target
  const potatoesNeeded = targetPotatoes - totalPotatoes; // 3000 - 2000 = 1000

  // We need to create 1000 potatoes via reflex gifts (2 potatoes each = 500 reflex gifts)
  // We want ~1000 total transactions, so ~500 regular + ~500 reflex = 1000
  const targetReflexGifts = Math.floor(potatoesNeeded / 2);
  const targetRegularGifts = targetTransactions - targetReflexGifts;

  let regularGiftsCount = 0;
  let reflexGiftsCount = 0;

  // Phase 1: Generate transactions until we reach targets
  while (transactions.length < targetTransactions) {
    // Find users with balance > 0
    const sendersWithBalance = users.filter((u) => (balances.get(u.id) || 0) > 0);

    if (sendersWithBalance.length === 0) {
      console.warn("No users with positive balance!");
      break;
    }

    // Pick random sender
    const sender = getRandomItem(sendersWithBalance);
    const senderBalance = balances.get(sender.id) || 0;

    // Pick random recipient (different from sender)
    const possibleRecipients = users.filter((u) => u.id !== sender.id);
    const recipient = getRandomItem(possibleRecipients);

    // Determine gift amount (1 to min(3, senderBalance))
    const maxGift = Math.min(3, senderBalance);
    const giftAmount = getRandomInt(1, maxGift);

    // Create transaction timestamp (distributed over past 30 days)
    const timeDiffMs = now.getTime() - thirtyDaysAgo.getTime();
    const randomOffsetMs = Math.random() * timeDiffMs;
    const timestamp = new Date(thirtyDaysAgo.getTime() + randomOffsetMs);

    // Create main transaction
    const mainTransaction: Transaction = {
      id: generateUUID(),
      fromUserId: sender.id,
      toUserId: recipient.id,
      amount: giftAmount,
      timestamp,
      isReflexGift: false,
    };

    transactions.push(mainTransaction);
    regularGiftsCount++;

    // Update balances
    balances.set(sender.id, senderBalance - giftAmount);
    balances.set(recipient.id, (balances.get(recipient.id) || 0) + giftAmount);

    // Determine if we should trigger reflex gift
    // We want to reach targetReflexGifts by the end
    const remainingTransactions = targetTransactions - transactions.length;
    const remainingReflexNeeded = targetReflexGifts - reflexGiftsCount;

    // Calculate dynamic reflex chance based on how many more we need
    let reflexChance = 0.35;
    if (remainingReflexNeeded > remainingTransactions * 0.5) {
      reflexChance = 0.7; // Need to be more aggressive
    } else if (remainingReflexNeeded > remainingTransactions * 0.3) {
      reflexChance = 0.55;
    }

    const shouldReflexGift =
      remainingTransactions > 0 &&
      (Math.random() < reflexChance || remainingReflexNeeded > remainingTransactions);

    if (shouldReflexGift && transactions.length < targetTransactions) {
      // Determine reflex gift amount - usually 2, but sometimes 3 if we need more potatoes
      const potatoesRemaining = targetPotatoes - totalPotatoes;
      const transactionsRemaining = targetTransactions - transactions.length;
      let reflexAmount = 2;

      // If we're running low on transactions and need more potatoes, give 3
      if (potatoesRemaining > transactionsRemaining * 1.5) {
        reflexAmount = 3;
      } else if (potatoesRemaining > transactionsRemaining && Math.random() < 0.5) {
        reflexAmount = 3;
      }

      // Create reflex transaction (NEW potatoes gifted back - this creates potatoes!)
      const reflexTransaction: Transaction = {
        id: generateUUID(),
        fromUserId: recipient.id,
        toUserId: sender.id,
        amount: reflexAmount,
        timestamp: new Date(timestamp.getTime() + 1000), // 1 second after main transaction
        isReflexGift: true,
        reflexOfTransactionId: mainTransaction.id,
      };

      transactions.push(reflexTransaction);
      reflexGiftsCount++;

      // Update balances - recipient doesn't lose potatoes (they're created!)
      balances.set(sender.id, (balances.get(sender.id) || 0) + reflexAmount);

      // Increment total potato count
      totalPotatoes += reflexAmount;
    }
  }

  // Sort transactions by timestamp
  transactions.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());

  // Log statistics
  console.log(`Generated ${transactions.length} transactions`);
  console.log(`Total potatoes in circulation: ${totalPotatoes}`);
  console.log(
    `Reflex gifts: ${transactions.filter((t) => t.isReflexGift).length}`
  );

  return transactions;
}

export function generateData() {
  console.log("Generating users...");
  const users = generateUsers(200);
  console.log(`✓ Generated ${users.length} users`);

  console.log("\nGenerating transactions...");
  const transactions = generateTransactions(users);
  console.log(`✓ Generated ${transactions.length} transactions`);

  // Calculate final balances for validation
  const balances = new Map<string, number>();
  users.forEach((u) => balances.set(u.id, 10));

  transactions.forEach((tx) => {
    const recipientBalance = balances.get(tx.toUserId) || 0;

    if (tx.isReflexGift) {
      // Reflex gifts create new potatoes (don't deduct from sender)
      balances.set(tx.toUserId, recipientBalance + tx.amount);
    } else {
      // Regular gifts transfer potatoes
      const senderBalance = balances.get(tx.fromUserId) || 0;
      balances.set(tx.fromUserId, senderBalance - tx.amount);
      balances.set(tx.toUserId, recipientBalance + tx.amount);
    }
  });

  const totalPotatoes = Array.from(balances.values()).reduce(
    (sum, balance) => sum + balance,
    0
  );
  const minBalance = Math.min(...Array.from(balances.values()));
  const maxBalance = Math.max(...Array.from(balances.values()));

  console.log("\nValidation:");
  console.log(`  Total potatoes: ${totalPotatoes}`);
  console.log(`  Min balance: ${minBalance}`);
  console.log(`  Max balance: ${maxBalance}`);
  console.log(
    `  Reflex gift rate: ${(
      (transactions.filter((t) => t.isReflexGift).length / (transactions.length - transactions.filter((t) => t.isReflexGift).length)) *
      100
    ).toFixed(1)}%`
  );

  return { users, transactions };
}
