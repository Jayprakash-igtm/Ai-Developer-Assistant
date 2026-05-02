import mongoose from "mongoose";

const MONGO_URI = `mongodb://jayprakashbts2004:Sameer%402004@ac-zkq8dkz-shard-00-00.egnxprp.mongodb.net:27017,ac-zkq8dkz-shard-00-01.egnxprp.mongodb.net:27017,ac-zkq8dkz-shard-00-02.egnxprp.mongodb.net:27017/?ssl=true&replicaSet=atlas-md3891-shard-0&authSource=admin&appName=Ai_Development_productivity_Tracker`;

const ActivitySchema = new mongoose.Schema({}, { strict: false });
const Activity = mongoose.model("Activity", ActivitySchema);

async function seed() {
  await mongoose.connect(MONGO_URI);

  const data = [
{
  "userId": "69e08ccafba73e80ac2eb36b",
  "startTime": "2026-04-21T07:30:00.000Z",
  "endTime": "2026-04-21T09:00:00.000Z",
  "duration": 90,
  "projectName": "NEW",
  "fileName": "app/login/page.tsx",
  "language": "typescriptreact",
  "isActive": true,
  "idleTime": 5,
  "source": "vscode"
},
{
  "userId": "69e08ccafba73e80ac2eb36b",
  "startTime": "2026-04-22T08:00:00.000Z",
  "endTime": "2026-04-22T10:10:00.000Z",
  "duration": 130,
  "projectName": "NEW",
  "fileName": "app/login/page.tsx",
  "language": "typescriptreact",
  "isActive": true,
  "idleTime": 10,
  "source": "vscode"
},
{
  "userId": "69e08ccafba73e80ac2eb36b",
  "startTime": "2026-04-23T09:00:00.000Z",
  "endTime": "2026-04-23T11:00:00.000Z",
  "duration": 120,
  "projectName": "NEW",
  "fileName": "app/login/page.tsx",
  "language": "typescriptreact",
  "isActive": true,
  "idleTime": 8,
  "source": "vscode"
},

{
  "userId": "69e08ccafba73e80ac2eb36b",
  "startTime": "2026-04-24T07:00:00.000Z",
  "endTime": "2026-04-24T09:30:00.000Z",
  "duration": 150,
  "projectName": "NEW",
  "fileName": "app/dashboard/page.tsx",
  "language": "typescriptreact",
  "isActive": true,
  "idleTime": 12,
  "source": "vscode"
},
{
  "userId": "69e08ccafba73e80ac2eb36b",
  "startTime": "2026-04-25T08:20:00.000Z",
  "endTime": "2026-04-25T10:00:00.000Z",
  "duration": 100,
  "projectName": "NEW",
  "fileName": "app/dashboard/page.tsx",
  "language": "typescriptreact",
  "isActive": true,
  "idleTime": 7,
  "source": "vscode"
},

{
  "userId": "69e08ccafba73e80ac2eb36b",
  "startTime": "2026-04-26T06:50:00.000Z",
  "endTime": "2026-04-26T09:10:00.000Z",
  "duration": 140,
  "projectName": "NEW",
  "fileName": "components/navbar.tsx",
  "language": "typescriptreact",
  "isActive": true,
  "idleTime": 6,
  "source": "vscode"
},
{
  "userId": "69e08ccafba73e80ac2eb36b",
  "startTime": "2026-04-27T07:10:00.000Z",
  "endTime": "2026-04-27T09:40:00.000Z",
  "duration": 150,
  "projectName": "NEW",
  "fileName": "components/navbar.tsx",
  "language": "typescriptreact",
  "isActive": true,
  "idleTime": 9,
  "source": "vscode"
},

{
  "userId": "69e08ccafba73e80ac2eb36b",
  "startTime": "2026-04-28T08:00:00.000Z",
  "endTime": "2026-04-28T10:30:00.000Z",
  "duration": 150,
  "projectName": "NEW",
  "fileName": "components/sidebar.tsx",
  "language": "typescriptreact",
  "isActive": true,
  "idleTime": 11,
  "source": "vscode"
},
{
  "userId": "69e08ccafba73e80ac2eb36b",
  "startTime": "2026-04-29T08:30:00.000Z",
  "endTime": "2026-04-29T11:00:00.000Z",
  "duration": 150,
  "projectName": "NEW",
  "fileName": "components/sidebar.tsx",
  "language": "typescriptreact",
  "isActive": true,
  "idleTime": 10,
  "source": "vscode"
},

{
  "userId": "69e08ccafba73e80ac2eb36b",
  "startTime": "2026-04-30T07:40:00.000Z",
  "endTime": "2026-04-30T09:20:00.000Z",
  "duration": 100,
  "projectName": "NEW",
  "fileName": "lib/api.ts",
  "language": "typescript",
  "isActive": true,
  "idleTime": 5,
  "source": "vscode"
},

{
  "userId": "69e08ccafba73e80ac2eb36b",
  "startTime": "2026-05-01T07:00:00.000Z",
  "endTime": "2026-05-01T09:45:00.000Z",
  "duration": 165,
  "projectName": "NEW",
  "fileName": "lib/api.ts",
  "language": "typescript",
  "isActive": true,
  "idleTime": 12,
  "source": "vscode"
},

{
  "userId": "69e08ccafba73e80ac2eb36b",
  "startTime": "2026-05-02T08:10:00.000Z",
  "endTime": "2026-05-02T10:00:00.000Z",
  "duration": 110,
  "projectName": "NEW",
  "fileName": "utils/helpers.ts",
  "language": "typescript",
  "isActive": true,
  "idleTime": 6,
  "source": "vscode"
},

{
  "userId": "69e08ccafba73e80ac2eb36b",
  "startTime": "2026-05-03T09:00:00.000Z",
  "endTime": "2026-05-03T11:20:00.000Z",
  "duration": 140,
  "projectName": "NEW",
  "fileName": "utils/helpers.ts",
  "language": "typescript",
  "isActive": true,
  "idleTime": 8,
  "source": "vscode"
},

{
  "userId": "69e08ccafba73e80ac2eb36b",
  "startTime": "2026-05-04T07:30:00.000Z",
  "endTime": "2026-05-04T09:00:00.000Z",
  "duration": 90,
  "projectName": "NEW",
  "fileName": "styles/global.css",
  "language": "css",
  "isActive": true,
  "idleTime": 4,
  "source": "vscode"
},

{
  "userId": "69e08ccafba73e80ac2eb36b",
  "startTime": "2026-05-05T08:00:00.000Z",
  "endTime": "2026-05-05T10:30:00.000Z",
  "duration": 150,
  "projectName": "NEW",
  "fileName": "styles/global.css",
  "language": "css",
  "isActive": true,
  "idleTime": 7,
  "source": "vscode"
}
];

  await Activity.insertMany(data);

  console.log("✅ Data inserted successfully");
  process.exit();
}

seed();