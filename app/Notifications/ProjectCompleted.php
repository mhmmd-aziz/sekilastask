<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ProjectCompleted extends Notification
{
    use Queueable;

    protected $project;
    protected $closedBy;

    /**
     * Create a new notification instance.
     */
    public function __construct($project, $closedBy)
    {
        $this->project = $project;
        $this->closedBy = $closedBy;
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
            'type' => 'completed',
            'title' => 'Project Selesai: ' . $this->project->name,
            'message' => "Project telah ditandai selesai oleh {$this->closedBy->name}. Kerja bagus!",
            'link' => route('tasks.show', $this->project->uuid),
            'project_id' => $this->project->id,
            'actor_id' => $this->closedBy->id,
            'actor_name' => $this->closedBy->name,
            'created_at' => now(),
        ];
    }
}
