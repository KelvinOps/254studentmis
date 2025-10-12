// src/actions/class.ts
'use server';

import prisma from '@/app/lib/prisma'; 

export async function getClasses() {
  try {
    const classes = await prisma.class.findMany({
      where: {
        status: 'Active',
      },
      include: {
        programme: {
          select: {
            id: true,
            code: true,
            name: true,
          },
        },
      },
      orderBy: {
        code: 'asc',
      },
    });

    return {
      success: true,
      data: classes,
    };
  } catch (error) {
    console.error('Error fetching classes:', error);
    return {
      success: false,
      error: 'Failed to fetch classes',
      data: [],
    };
  }
}

export async function getClassById(id: string) {
  try {
    const classData = await prisma.class.findUnique({
      where: { id },
      include: {
        programme: true,
        students: {
          select: {
            id: true,
            admissionNumber: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    if (!classData) {
      return {
        success: false,
        error: 'Class not found',
      };
    }

    return {
      success: true,
      data: classData,
    };
  } catch (error) {
    console.error('Error fetching class:', error);
    return {
      success: false,
      error: 'Failed to fetch class details',
    };
  }
}

export async function createClass(data: {
  code: string;
  name: string;
  programmeId: string;
  branch: string;
  sessionType: string;
  modeOfStudy: string;
  startDate: Date;
  endDate: Date;
  numberOfTeachers?: number;
}) {
  try {
    const newClass = await prisma.class.create({
      data: {
        ...data,
        status: 'Active',
      },
    });

    return {
      success: true,
      data: newClass,
    };
  } catch (error) {
    console.error('Error creating class:', error);
    return {
      success: false,
      error: 'Failed to create class',
    };
  }
}

export async function updateClass(id: string, data: {
  code?: string;
  name?: string;
  programmeId?: string;
  branch?: string;
  sessionType?: string;
  modeOfStudy?: string;
  startDate?: Date;
  endDate?: Date;
  numberOfTeachers?: number;
  status?: string;
}) {
  try {
    const updatedClass = await prisma.class.update({
      where: { id },
      data,
    });

    return {
      success: true,
      data: updatedClass,
    };
  } catch (error) {
    console.error('Error updating class:', error);
    return {
      success: false,
      error: 'Failed to update class',
    };
  }
}

export async function deleteClass(id: string) {
  try {
    await prisma.class.delete({
      where: { id },
    });

    return {
      success: true,
    };
  } catch (error) {
    console.error('Error deleting class:', error);
    return {
      success: false,
      error: 'Failed to delete class',
    };
  }
}