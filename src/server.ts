import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import prisma from './config/prisma';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    message: 'BarberShop API is running',
    status: 'healthy',
  });
});

// Services endpoints
app.get('/api/services', async (req: Request, res: Response) => {
  try {
    const services = await prisma.service.findMany();
    res.json(services);
  } catch (error: any) {
    console.error('Error fetching services:', error);
    res.status(500).json({
      error: 'Failed to fetch services',
      details: error.message,
    });
  }
});

// Users endpoints
app.get('/api/users', async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
  select: {
    id: true,
    email: true,
    role: true,
    name: true,
    phone: true,
    createdAt: true,
    updatedAt: true,
  },
});
    res.json(users);
  } catch (error: any) {
    console.error('Error fetching users:', error);
    res.status(500).json({
      error: 'Failed to fetch users',
      details: error.message,
    });
  }
});

// Appointments endpoints
app.get('/api/appointments', async (req: Request, res: Response) => {
  try {
    const appointments = await prisma.appointment.findMany({
      include: {
        user: true,
        service: true,
      },
    });
    res.json(appointments);
  } catch (error: any) {
    console.error('Error fetching appointments:', error);
    res.status(500).json({
      error: 'Failed to fetch appointments',
      details: error.message,
    });
  }
});

// Test connection
app.get('/api/test-connection', async (req: Request, res: Response) => {
  try {
    const usersCount = await prisma.user.count();
    const servicesCount = await prisma.service.count();
    const appointmentsCount = await prisma.appointment.count();

    res.json({
      message: 'Database connection successful',
      stats: {
        users: usersCount,
        services: servicesCount,
        appointments: appointmentsCount,
      },
    });
  } catch (error: any) {
    console.error('Database connection failed:', error);
    res.status(500).json({
      error: 'Database connection failed',
      details: error.message,
    });
  }
});

// Error handling
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log(`Test connection: http://localhost:${PORT}/api/test-connection`); console.log(`Services: http://localhost:${PORT}/api/services`);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});