import mongoose from 'mongoose';
import Employee from '../models/Employee.js';

/**
 * @desc    Get all employees with optional search & status filter
 * @route   GET /api/employees
 * @access  Public
 */
export const getEmployees = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const query = {};

    // Filter by status if provided ('Active' or 'Inactive')
    if (status && ['Active', 'Inactive'].includes(status)) {
      query.status = status;
    }

    // Search by name, email, or department
    if (search && search.trim() !== '') {
      const searchRegex = new RegExp(search.trim(), 'i');
      query.$or = [
        { name: searchRegex },
        { email: searchRegex },
        { department: searchRegex }
      ];
    }

    // Newest first
    const employees = await Employee.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: employees.length,
      data: employees
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single employee by ID
 * @route   GET /api/employees/:id
 * @access  Public
 */
export const getEmployeeById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid employee ID format'
      });
    }

    const employee = await Employee.findById(id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: `Employee not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      data: employee
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Add a new employee
 * @route   POST /api/employees
 * @access  Public
 */
export const createEmployee = async (req, res, next) => {
  try {
    const { name, email, phone, department, designation, joiningDate, status } = req.body;

    // Validate presence of required fields
    if (!name || !email || !phone || !department || !designation || !joiningDate) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields: name, email, phone, department, designation, joiningDate'
      });
    }

    // Check if email already exists
    const existingEmployee = await Employee.findOne({ email: email.toLowerCase().trim() });
    if (existingEmployee) {
      return res.status(400).json({
        success: false,
        message: `An employee with email '${email}' already exists.`
      });
    }

    const employee = await Employee.create({
      name,
      email: email.toLowerCase().trim(),
      phone,
      department,
      designation,
      joiningDate,
      status: status || 'Active'
    });

    res.status(201).json({
      success: true,
      message: 'Employee added successfully',
      data: employee
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an existing employee
 * @route   PUT /api/employees/:id
 * @access  Public
 */
export const updateEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid employee ID format'
      });
    }

    const { name, email, phone, department, designation, joiningDate, status } = req.body;

    // If email is being changed, check if it's already taken by another employee
    if (email) {
      const existingEmployee = await Employee.findOne({
        email: email.toLowerCase().trim(),
        _id: { $ne: id }
      });

      if (existingEmployee) {
        return res.status(400).json({
          success: false,
          message: `An employee with email '${email}' already exists.`
        });
      }
    }

    const updatedData = {
      ...(name !== undefined && { name }),
      ...(email !== undefined && { email: email.toLowerCase().trim() }),
      ...(phone !== undefined && { phone }),
      ...(department !== undefined && { department }),
      ...(designation !== undefined && { designation }),
      ...(joiningDate !== undefined && { joiningDate }),
      ...(status !== undefined && { status })
    };

    const employee = await Employee.findByIdAndUpdate(id, updatedData, {
      new: true,
      runValidators: true
    });

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: `Employee not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Employee updated successfully',
      data: employee
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete an employee
 * @route   DELETE /api/employees/:id
 * @access  Public
 */
export const deleteEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid employee ID format'
      });
    }

    const employee = await Employee.findByIdAndDelete(id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: `Employee not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Employee deleted successfully',
      data: { id }
    });
  } catch (error) {
    next(error);
  }
};
