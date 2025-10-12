// src/actions/department.ts
'use server';

// CHANGE THIS LINE - Remove the curly braces!
import prisma from '@/app/lib/prisma';

export async function getDepartments() {
  try {
    const departments = await prisma.department.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        name: 'asc',
      },
    });

    return {
      success: true,
      data: departments,
    };
  } catch (error) {
    console.error('Error fetching departments:', error);
    return {
      success: false,
      error: 'Failed to fetch departments',
      data: [],
    };
  }
}

export async function getDepartmentById(id: string) {
  try {
    const department = await prisma.department.findUnique({
      where: { id },
      include: {
        programmes: {
          where: {
            isActive: true,
          },
        },
        students: {
          select: {
            id: true,
            admissionNumber: true,
            firstName: true,
            lastName: true,
          },
          take: 10,
        },
      },
    });

    if (!department) {
      return {
        success: false,
        error: 'Department not found',
      };
    }

    return {
      success: true,
      data: department,
    };
  } catch (error) {
    console.error('Error fetching department:', error);
    return {
      success: false,
      error: 'Failed to fetch department details',
    };
  }
}

export async function getProgrammesByDepartment(departmentId: string) {
  try {
    const programmes = await prisma.programme.findMany({
      where: {
        departmentId,
        isActive: true,
      },
      orderBy: {
        name: 'asc',
      },
    });

    return {
      success: true,
      data: programmes,
    };
  } catch (error) {
    console.error('Error fetching programmes:', error);
    return {
      success: false,
      error: 'Failed to fetch programmes',
      data: [],
    };
  }
}

export async function createDepartment(data: {
  code: string;
  name: string;
  description?: string;
}) {
  try {
    const department = await prisma.department.create({
      data: {
        ...data,
        isActive: true,
      },
    });

    return {
      success: true,
      data: department,
    };
  } catch (error) {
    console.error('Error creating department:', error);
    return {
      success: false,
      error: 'Failed to create department',
    };
  }
}

export async function updateDepartment(
  id: string,
  data: {
    code?: string;
    name?: string;
    description?: string;
    isActive?: boolean;
  }
) {
  try {
    const department = await prisma.department.update({
      where: { id },
      data,
    });

    return {
      success: true,
      data: department,
    };
  } catch (error) {
    console.error('Error updating department:', error);
    return {
      success: false,
      error: 'Failed to update department',
    };
  }
}

export async function deleteDepartment(id: string) {
  try {
    await prisma.department.delete({
      where: { id },
    });

    return {
      success: true,
    };
  } catch (error) {
    console.error('Error deleting department:', error);
    return {
      success: false,
      error: 'Failed to delete department',
    };
  }
}