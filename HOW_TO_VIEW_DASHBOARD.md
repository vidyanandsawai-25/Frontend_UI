# How to View Your New Dashboard

## Quick Access Guide

### 1. **Direct URL Access**
Navigate to: `http://localhost:3000/water-tax/citizen?view=dashboard`

This will directly show the dashboard (if you have session data).

### 2. **Complete Login Flow**
Follow these steps to see the full user journey:

1. **Landing Page**
   - URL: `http://localhost:3000/water-tax/citizen`
   - Click on "Citizen Login" or "Get Started"

2. **Login Screen**
   - URL: `http://localhost:3000/water-tax/citizen?view=login`
   - Enter your mobile/property number
   - Submit the form

3. **OTP Screen**
   - URL: `http://localhost:3000/water-tax/citizen?view=otp`
   - Enter the OTP sent to you
   - Verify OTP

4. **Property Selection** (if multiple properties)
   - URL: `http://localhost:3000/water-tax/citizen?view=select-property`
   - Select the property you want to manage

5. **Dashboard** ✨
   - URL: `http://localhost:3000/water-tax/citizen?view=dashboard`
   - **Your new dashboard will appear here!**

## What Changed

### Files Updated:
1. ✅ `src/components/modules/water-tax/citizen/screens/DashboardScreenNew.tsx` - Your new dashboard
2. ✅ `src/components/modules/water-tax/citizen/screens/DashboardWrapper.tsx` - Client wrapper for navigation
3. ✅ `src/components/modules/water-tax/citizen/index.ts` - Added exports
4. ✅ `src/app/water-tax/citizen/page.tsx` - Updated to use new dashboard

### What You'll See:
- 🎉 Animated announcement marquee
- 📊 Stats cards (Active Connections, Total Due, Water Consumed, Grievances)
- 🏠 Property switcher (if multiple properties)
- 💧 My Connections section with checkboxes
- 💰 Bulk payment functionality
- 📈 Water usage analytics with charts
- 📋 Recent activity feed
- ⚡ Quick action buttons

## Testing Tips

### For Development:
Since you're in development mode, you can test the dashboard by:

1. **Mock Data Route** (Fastest way):
   - Simply navigate to: `http://localhost:3000/water-tax/citizen?view=dashboard`
   - The mock data in the actions.ts will populate the dashboard

2. **Test Different Properties**:
   - Edit the mock data in `src/app/water-tax/citizen/actions.ts`
   - Add more connections to see multi-property behavior

3. **Test API Integration**:
   - Replace mock data with real API calls in actions.ts
   - Update the `getCitizenCandidate()` function

## Current Mock Data Structure

Your dashboard expects this data structure:
```typescript
{
  name: "Rahul Patil",
  mobile: "9876543210",
  selectedProperty: "PROP-11001",
  allProperties: [
    {
      propertyNumber: "PROP-11001",
      address: "Shivaji Nagar, Ward 3",
      connectionCount: 2
    }
  ]
}
```

## Next Steps

### 1. Install Missing Dependencies
Run this command to install required packages:
```bash
npm install @radix-ui/react-checkbox @radix-ui/react-dialog @radix-ui/react-popover sonner
```

### 2. Update Mock Data (Optional)
Edit `src/app/water-tax/citizen/actions.ts` to add more realistic data for testing.

### 3. Connect Real APIs
Replace the mock data in actions.ts with actual API calls to your backend.

## Navigation Flow

After login and OTP success, the flow is:

```
Landing → Login → OTP → Property Selection (if needed) → Dashboard
  ↓         ↓       ↓              ↓                          ↓
view=     view=   view=     view=select-property      view=dashboard
landing   login   otp
```

The dashboard appears when `view=dashboard` is in the URL query parameter.

## Troubleshooting

### Dashboard Not Showing?
1. Check the URL has `?view=dashboard`
2. Verify you have session data (check browser console)
3. Check for any console errors

### Components Not Loading?
1. Make sure dependencies are installed
2. Run `npm install` if needed
3. Restart the dev server: `npm run dev`

### Styling Issues?
1. Check that `globals.css` has the marquee animation
2. Verify Tailwind is processing the styles
3. Clear browser cache and reload

## Support
For any issues, check the DASHBOARD_README.md file for detailed API integration guide.
