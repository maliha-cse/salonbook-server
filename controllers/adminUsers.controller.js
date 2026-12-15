
import { ObjectId } from "mongodb";
import { getDB } from "../config/db.js";

// Get all customers
export const getAllCustomers = async (req, res) => {
  try {
    const db = getDB();

    const customers = await db
      .collection("user")
      .find(
        { role: "customer" },
        {
          projection: {
            _id: 1,
            name: 1,
            email: 1,
            image: 1,
            phone: 1,
            isBlocked: 1,
            createdAt: 1,
          },
        }
      )
      .sort({ createdAt: -1 })
      .toArray();

    return res.status(200).json({
      success: true,
      count: customers.length,
      customers,
    });
  } catch (error) {
    console.error("Get customers error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch customers.",
    });
  }
};

// Block a customer
export const blockCustomer = async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid customer ID.",
      });
    }

    const db = getDB();

    const result = await db.collection("user").updateOne(
      { _id: new ObjectId(id), role: "customer" },
      {
        $set: {
          isBlocked: true,
          updatedAt: new Date(),
        },
      }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Customer not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Customer blocked successfully.",
    });
  } catch (error) {
    console.error("Block customer error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to block customer.",
    });
  }
};

// Unblock a customer
export const unblockCustomer = async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid customer ID.",
      });
    }

    const db = getDB();

    const result = await db.collection("user").updateOne(
      { _id: new ObjectId(id), role: "customer" },
      {
        $set: {
          isBlocked: false,
          updatedAt: new Date(),
        },
      }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Customer not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Customer unblocked successfully.",
    });
  } catch (error) {
    console.error("Unblock customer error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to unblock customer.",
    });
  }
};
