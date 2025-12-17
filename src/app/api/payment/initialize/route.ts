import { NextRequest, NextResponse } from 'next/server';
import { paymentProcessorFactory } from '@/lib/payment';
import type { PaymentInitializeParams, PaymentMethod, ApiResponse } from '@/types';

interface InitializePaymentRequest extends PaymentInitializeParams {
  paymentMethod: PaymentMethod;
}

export async function POST(request: NextRequest) {
  try {
    const body: InitializePaymentRequest = await request.json();

    // Validate required fields
    if (!body.paymentMethod) {
      return NextResponse.json(
        {
          success: false,
          error: 'Payment method is required',
          timestamp: Date.now(),
        },
        { status: 400 }
      );
    }

    if (!body.bookingId || !body.amount || !body.currency || !body.customerEmail) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields: bookingId, amount, currency, customerEmail',
          timestamp: Date.now(),
        },
        { status: 400 }
      );
    }

    // Check if payment method is available
    if (!paymentProcessorFactory.isMethodAvailable(body.paymentMethod)) {
      return NextResponse.json(
        {
          success: false,
          error: `Payment method '${body.paymentMethod}' is not available`,
          availableMethods: paymentProcessorFactory.getAvailableMethods(),
          timestamp: Date.now(),
        },
        { status: 400 }
      );
    }

    // Get the payment processor
    const processor = paymentProcessorFactory.getProcessor(body.paymentMethod);

    // Initialize the transaction
    const result = await processor.initializeTransaction({
      bookingId: body.bookingId,
      amount: body.amount,
      currency: body.currency,
      customerEmail: body.customerEmail,
      description: body.description || `Booking ${body.bookingId}`,
      metadata: body.metadata,
    });

    const response: ApiResponse<typeof result> = {
      success: result.success,
      data: result,
      timestamp: Date.now(),
    };

    return NextResponse.json(response, {
      status: result.success ? 200 : 400,
    });
  } catch (error) {
    console.error('Payment initialization error:', error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Payment initialization failed',
        timestamp: Date.now(),
      },
      { status: 500 }
    );
  }
}
