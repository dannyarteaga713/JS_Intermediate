// Task 1: Declare The Task Array and The Interval ID
// TODO: Begin by declaring an array to hold your one-time tasks (`oneTimeTasks`) and variables for any interval IDs you'll need for continuous tasks (`monitoringTaskId`).
let oneTimeTasks = [];
let monitoringTaskId;

// Task 2: Add One-Time Task Function
function addOneTimeTask (func, delay)
{
	// TODO: Write a function named `addOneTimeTask` that accepts a function (`func`) and a delay (`delay`) as parameters. This function should add an object containing both parameters into the `oneTimeTasks` array.
	oneTimeTasks.push({ func, delay });
}

// Task 3: Run One-Time Tasks Function
function runOneTimeTasks ()
{
	// TODO: Create a function named `runOneTimeTasks` that iterates over the `oneTimeTasks` array and uses `setTimeout` to schedule each task according to its delay.
	oneTimeTasks.forEach(task => {
		setTimeout(task.func, task.delay);
	});
}

// Task 4: Start Monitoring Function
function startMonitoring ()
{
	// TODO: Write a function named `startMonitoring` that uses `setInterval` to simulate continuous monitoring. This function should print a message every few seconds and store the interval ID in `monitoringTaskId`.
	console.log("--- Initializing Space Station Monitoring ---");
	monitoringTaskId = setInterval(() => {
		console.log("Monitoring Update: All systems nominal. 🛸");
	}, 2000);
}

// Task 5: Stop Monitoring Function
function stopMonitoring ()
{
	// TODO: Implement a function named `stopMonitoring` that stops the continuous monitoring by using `clearInterval` on `monitoringTaskId`.
	clearInterval(monitoringTaskId);
	console.log("--- Monitoring Suspended for Launch ---");
}

// Task 6: Start Countdown Function
function startCountdown (duration)
{
	// TODO: Create a function named `startCountdown` that takes a duration parameter. Use `setInterval` to decrease the countdown every second and print the remaining time. Use `clearInterval` to stop the countdown when it reaches zero, printing a "Liftoff!" message.
	let timeLeft = duration;
	console.log(`Countdown initiated: ${timeLeft} seconds.`);

	const countdownId = setInterval(() => {
		timeLeft--;
		
		if (timeLeft > 0) {
			console.log(`T-minus ${timeLeft}...`);
		} else {
			console.log("🚀 Liftoff! Intergalactic Espresso Explorer is away!");
			clearInterval(countdownId);
		}
	}, 1000);
}

// Task 7: Schedule Pre-Launch Activities and Launch
function scheduleMission ()
{
	// TODO: Use the functions you've created to schedule the pre-launch system check, start and stop monitoring, and execute the countdown. Make sure to adjust the delays appropriately to simulate a real mission timeline.

	// 1. Queue one-time system checks
	addOneTimeTask(() => console.log("System Check: Pressurizing fuel tanks..."), 1500);
	addOneTimeTask(() => console.log("System Check: Navigation systems locked."), 3500);

	// 2. Start ongoing monitoring
	startMonitoring();

	// 3. Execute the queued one-time tasks
	runOneTimeTasks();

	// 4. Stop monitoring after 8 seconds (just before the countdown ends)
	setTimeout(() => {
		stopMonitoring();
	}, 8000);

	// 5. Start the final 5-second countdown after a 5-second delay
	setTimeout(() => {
		startCountdown(5);
	}, 5000);
}

scheduleMission(); // Starts the mission.