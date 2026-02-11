<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class TaskAssigned extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    public function __construct($card, $assigner)
    {
        $this->card = $card;
        $this->assigner = $assigner;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['database'];
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'type' => 'assigned',
            'title' => 'Tugas Baru: ' . $this->card->title,
            'message' => "Anda ditugaskan oleh {$this->assigner->name} di project {$this->card->task->name}",
            'link' => route('tasks.show', $this->card->task->uuid), // Link ke board project
            'card_id' => $this->card->id,
            'actor_id' => $this->assigner->id,
            'actor_name' => $this->assigner->name,
            'created_at' => now(),
        ];
    }
}
