const { MongoClient, ObjectId } = require('mongodb');
const dns = require('dns');

// Force use of Google DNS to resolve Atlas SRV records
try {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (e) {
  // Ignore error if setServers is not available
}

require('dotenv').config({ path: '.env.local' });

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI not found');

  const client = new MongoClient(uri, {
    family: 4,
    serverSelectionTimeoutMS: 5000,
  });
  try {
    await client.connect();
    const db = client.db();

    // Clear existing data
    await db.collection('projects').deleteMany({});
    await db.collection('users').deleteMany({});
    await db.collection('productinstances').deleteMany({});
    await db.collection('dashboardconfigs').deleteMany({});
    await db.collection('conversations').deleteMany({});
    await db.collection('messages').deleteMany({});
    await db.collection('projectinsights').deleteMany({});

    console.log('Cleared existing data');

    // 1. Create a Project
    const projectId = new ObjectId();
    await db.collection('projects').insertOne({
      _id: projectId,
      name: 'Acme Corp',
      slug: 'acme-corp',
      integrations: { shopify: true, crm: false },
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // 2. Create an Admin User
    const userId = new ObjectId();
    await db.collection('users').insertOne({
      _id: userId,
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'admin',
      projectIds: [projectId],
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // 3. Create Product Instances
    const instanceId1 = new ObjectId();
    await db.collection('productinstances').insertMany([
      {
        _id: instanceId1,
        projectId,
        name: 'Sales Bot',
        productType: 'AI Sales Assistant',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        projectId,
        name: 'Support Agent',
        productType: 'Customer Support',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ]);

    // 4. Create Dashboard Config
    await db.collection('dashboardconfigs').insertOne({
      projectId,
      sections: [
        {
          id: 'overview',
          title: 'Project Overview',
          widgets: [
            {
              id: 'w1',
              type: 'stat',
              title: 'Total Conversations',
              width: '1/3',
              config: { value: '1,234', trend: '+12%' }
            },
            {
              id: 'w2',
              type: 'stat',
              title: 'Total Messages',
              width: '1/3',
              config: { value: '8,421', trend: '+18%' }
            },
            {
              id: 'w3',
              type: 'stat',
              title: 'AI Accuracy',
              width: '1/3',
              config: { value: '98.2%', trend: '+0.5%' }
            }
          ]
        },
        {
          id: 'activity',
          title: 'Recent Activity',
          widgets: [
            {
              id: 'w4',
              type: 'recent_activity',
              title: 'Latest Chats',
              width: '2/3',
              config: { limit: 5 }
            },
            {
              id: 'w5',
              type: 'integrations_status',
              title: 'Integration Health',
              width: '1/3',
              config: {}
            }
          ]
        }
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    console.log('Seeding complete!');
    console.log('Project Slug: acme-corp');
    console.log('User: admin@example.com');

    // 5. Create Project Insights
    await db.collection('projectinsights').insertMany([
      {
        projectId,
        type: 'growth',
        title: 'Weekly Retention',
        value: '84%',
        description: 'User retention has increased by 5% compared to last week.',
        priority: 'high',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        projectId,
        type: 'performance',
        title: 'Avg. Response Time',
        value: '1.2s',
        description: 'AI response latency is within optimal range.',
        priority: 'medium',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ]);
  } finally {
    await client.close();
  }
}

seed().catch(console.error);
