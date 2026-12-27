New inquiry from the website ({{ $inquiry->reference }})

Name: {{ $inquiry->name }}
Company: {{ $inquiry->company }}
Email: {{ $inquiry->email }}
Phone: {{ $inquiry->phone ?: '-' }}
Country: {{ $inquiry->country ?: '-' }}
Product: {{ $inquiry->product ?: '-' }}
Quantity: {{ $inquiry->quantity ?: '-' }}

{{ $inquiry->message }}

Open it in the admin panel: {{ url('/admin/inquiries/'.$inquiry->id) }}
Reply to this email to answer the buyer directly.
